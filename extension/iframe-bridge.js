/**
 * Iframe bridge script
 * Injected into iframes to forward element selection events to main frame
 */
(function() {
  'use strict';
  
  if (window.__HTMLSTEALER_IFRAME_BRIDGE__) {
    return;
  }
  window.__HTMLSTEALER_IFRAME_BRIDGE__ = true;

  let isActive = false;
  let mouseoverHandler = null;
  let clickHandler = null;

  function generateElementId(element) {
    const path = [];
    let current = element;
    
    while (current && current !== document.documentElement) {
      let selector = current.tagName.toLowerCase();
      
      if (current.id) {
        selector += '#' + current.id;
        path.unshift(selector);
        break;
      }
      
      if (current.className) {
        selector += '.' + Array.from(current.classList).join('.');
      }
      
      const parent = current.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter(
          child => child.tagName === current.tagName
        );
        if (siblings.length > 1) {
          const index = siblings.indexOf(current) + 1;
          selector += `:nth-of-type(${index})`;
        }
      }
      
      path.unshift(selector);
      current = current.parentElement;
    }
    
    return path.join(' > ');
  }

  function getElementBounds(element) {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      right: rect.right,
      bottom: rect.bottom
    };
  }

  function serializeElement(element) {
    return {
      tagName: element.tagName.toLowerCase(),
      id: element.id || '',
      className: element.className || '',
      textContent: element.textContent?.trim().substring(0, 100) || '',
      bounds: getElementBounds(element),
      selector: generateElementId(element),
      attributes: Array.from(element.attributes).reduce((acc, attr) => {
        acc[attr.name] = attr.value;
        return acc;
      }, {})
    };
  }

  function handleMouseOver(event) {
    if (!isActive) return;
    
    const target = event.target;
    if (!target || target.nodeType !== 1) return;

    event.stopPropagation();

    try {
      parent.postMessage({
        type: 'IFRAME_ELEMENT_HOVER',
        frameOrigin: window.location.origin,
        frameUrl: window.location.href,
        element: serializeElement(target),
        timestamp: Date.now()
      }, '*');
    } catch (error) {
      console.warn('Failed to forward mouseover event:', error);
    }
  }

  function handleClick(event) {
    if (!isActive) return;
    
    const target = event.target;
    if (!target || target.nodeType !== 1) return;

    event.preventDefault();
    event.stopPropagation();

    try {
      parent.postMessage({
        type: 'IFRAME_ELEMENT_CLICK',
        frameOrigin: window.location.origin,
        frameUrl: window.location.href,
        element: serializeElement(target),
        timestamp: Date.now()
      }, '*');
    } catch (error) {
      console.warn('Failed to forward click event:', error);
    }
  }

  function activate() {
    if (isActive) return;
    
    isActive = true;
    mouseoverHandler = handleMouseOver;
    clickHandler = handleClick;
    
    document.addEventListener('mouseover', mouseoverHandler, true);
    document.addEventListener('click', clickHandler, true);
    
    document.documentElement.style.setProperty(
      '--htmlstealer-iframe-active', 
      '1px solid rgba(0, 187, 255, 0.3)',
      'important'
    );
  }

  function deactivate() {
    if (!isActive) return;
    
    isActive = false;
    
    if (mouseoverHandler) {
      document.removeEventListener('mouseover', mouseoverHandler, true);
      mouseoverHandler = null;
    }
    
    if (clickHandler) {
      document.removeEventListener('click', clickHandler, true);
      clickHandler = null;
    }
    
    document.documentElement.style.removeProperty('--htmlstealer-iframe-active');
  }

  window.addEventListener('message', function(event) {
    if (event.source !== parent) return;
    
    if (event.data.type === 'IFRAME_BRIDGE_ACTIVATE') {
      activate();
    } else if (event.data.type === 'IFRAME_BRIDGE_DEACTIVATE') {
      deactivate();
    }
  }, false);

  window.addEventListener('beforeunload', deactivate);
  
  function sendReadyMessage() {
    try {
      parent.postMessage({
        type: 'IFRAME_BRIDGE_READY',
        frameOrigin: window.location.origin,
        frameUrl: window.location.href
      }, '*');
    } catch (error) {
      console.error('Failed to send bridge ready message:', error);
    }
  }

  sendReadyMessage();
  setTimeout(sendReadyMessage, 100);
  setTimeout(sendReadyMessage, 500);
  setTimeout(sendReadyMessage, 1000);
})();
