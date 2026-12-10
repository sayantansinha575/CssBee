/**
 * worker-proxy.js – shared between content scripts and the worker proxy iframe.
 * This file is loaded both in content scripts (to override Worker)
 * and in worker-proxy.html (which runs in an extension-origin iframe).
 */
(function () {
  'use strict';
  const isExtension = location.origin.startsWith('chrome-extension://');
  const EXTENSION_ORIGIN = chrome.runtime?.id ? `chrome-extension://${chrome.runtime.id}` : location.origin;
  const MSG_GET_TOKEN = 'worker-proxy wants to get communication token';

  // In an iframe loaded from an extension page (worker-proxy.html), location.origin equals EXTENSION_ORIGIN.
  // In that case, listen for messages coming from the content script.
  if (isExtension) {
    window.addEventListener('message', extensionProxyMessageHandler);
  } else {
    // In a content script – override the Worker constructor.
    window.Worker = ContentScriptWorker;
  }

  /**
   * In the proxy frame, listen for postMessage events from the content script.
   */
  function extensionProxyMessageHandler(event) {
    if (!event.data || !event.data.channel_token) {
      return;
    }
    createWorker(event.ports[0], event.ports[1], event.data.worker_url);
  }

  /**
   * Create a worker and connect it via message ports.
   *
   * @param {MessagePort} messagePort - Port for regular messages.
   * @param {MessagePort} metadataPort - Port for error and termination messages.
   * @param {string} url - URL of the Web Worker script.
   */
  async function createWorker(messagePort, metadataPort, url) {
    // If a chrome-extension:// URL is provided, fetch that script directly.
    // Otherwise fall back to the default extraction worker (worker/index.js).
    // Note: the extraction worker passes a blob: URL which can't be fetched
    // cross-origin, so it always hits the fallback.
    var fetchUrl = (url && url.startsWith('chrome-extension://')) ? url : 'worker/index.js';

    try {
      const response = await fetch(fetchUrl);
      const script = await response.text();
      const blob = new Blob([script], { type: 'text/javascript' });
      const workerUrl = URL.createObjectURL(blob);
      const worker = new Worker(workerUrl);

      worker.onmessage = function (event) {
        messagePort.postMessage(event.data);
      };
      worker.onerror = function (event) {
        metadataPort.postMessage({
          type: 'error',
          errorDetails: {
            message: event.message,
            filename: event.filename,
            lineno: event.lineno,
            colno: event.colno,
          },
        });
      };
      metadataPort.onmessage = function (event) {
        if (event.data.type === 'terminate') {
          worker.terminate();
          messagePort.close();
          metadataPort.close();
        }
      };
      messagePort.onmessage = function (event) {
        worker.postMessage(event.data);
      };
      metadataPort.start();
      messagePort.start();
    } catch (err) {
      console.error('[worker-proxy] createWorker failed:', err);
    }
  }

  // -- Code for content scripts (overriding the Worker constructor) --

  let proxyFrame;
  let proxyFrameMessageQueue = [];
  let proxyFrameReady = false;

  /**
   * Post a message to the worker proxy frame.
   *
   * @param {object} message - The message to post.
   * @param {Array} transferables - List of transferable objects.
   */
  function postMessageToWorkerProxy(message, transferables) {
    proxyFrameMessageQueue.push([message, transferables]);

    if (!proxyFrame) {
      loadFrameAndFlush();
    } else if (proxyFrameReady) {
      chrome.runtime.sendMessage(MSG_GET_TOKEN, function (token) {
        if (typeof token !== 'string') {
          console.warn('Failed to initialize Worker because of a missing session token.');
          return;
        }
        flushMessages(token);
      });
    }

    function loadFrameAndFlush() {
      proxyFrameReady = false;
      proxyFrame = document.createElement('iframe');
      proxyFrame.id = 'worker-proxy-frame';
      proxyFrame.src = chrome.runtime.getURL('worker-proxy.html');
      proxyFrame.style.cssText =
        'position:fixed!important;top:-99px!important;left:-99px!important;width:2px!important;height:2px!important;border:0!important';
      proxyFrame.onload = function () {
        chrome.runtime.sendMessage(MSG_GET_TOKEN, function (token) {
          if (typeof token !== 'string') {
            console.warn('Refused to initialize Web Worker because a session token could not be negotiated.');
            return;
          }
          proxyFrameReady = true;
          flushMessages(token);
        });
      };
      (document.body || document.documentElement).appendChild(proxyFrame);
    }

    function flushMessages(token) {
      const contentWindow = proxyFrame.contentWindow;
      if (!contentWindow) {
        console.warn('WARNING: The worker proxy frame was removed; reloading.');
        loadFrameAndFlush();
        return;
      }
      while (proxyFrameMessageQueue.length) {
        // Each queued item is [message, transferables]
        const data = proxyFrameMessageQueue.shift();
        data[0].channel_token = token;
        contentWindow.postMessage(data[0], '*', data[1]);
      }
    }
  }

  /**
   * Replacement Worker constructor for content scripts.
   *
   * @param {string} url - URL of the Web Worker script.
   * @returns {MessagePort} - A MessagePort acting as a proxy for the Worker.
   */
  function ContentScriptWorker(url) {
    if (!url) {
      throw new TypeError('Not enough arguments');
    }
    const messageChannel = new MessageChannel();
    const metadataChannel = new MessageChannel();

    // The port returned mimics the Worker object.
    const fakeWorker = messageChannel.port1;
    fakeWorker.terminate = function () {
      metadataChannel.port1.postMessage({ type: 'terminate' });
    };

    metadataChannel.port1.onmessage = function (event) {
      if (event.data.type === 'error') {
        const error = new ErrorEvent('error', event.data.errorDetails);
        fakeWorker.dispatchEvent(error);
        if (typeof fakeWorker.onerror === 'function') {
          fakeWorker.onerror(error);
        }
      }
    };

    messageChannel.port1.start();
    metadataChannel.port1.start();

    postMessageToWorkerProxy({ worker_url: url }, [messageChannel.port2, metadataChannel.port2]);

    // Hide nonstandard MessagePort methods from the exposed API.
    fakeWorker.close = fakeWorker.start = undefined;
    return fakeWorker;
  }
})();
