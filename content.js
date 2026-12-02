/*
 * REELS BLOCKER — Bulletproof Feed Reels Destroyer
 */

'use strict';

const HOST = window.location.hostname;
const IS_FB = HOST.includes('facebook.com');
const IS_IG = HOST.includes('instagram.com');

/* Never touch messages/direct */
if (window.location.pathname.startsWith('/messages') || window.location.pathname.startsWith('/direct')) {
  // exit
}

function isInsideChat(el) {
  if (!el) return false;
  return Boolean(
    el.closest(
      '[role="region"][aria-label*="Chat" i], ' +
      '[role="dialog"], ' +
      '[data-pagelet*="Chat"], ' +
      '[data-pagelet*="Messaging"], ' +
      'div[aria-label*="Messenger" i], ' +
      'div[aria-label*="Chats" i]'
    )
  );
}

function purgeFacebookReels() {
  if (isInsideChat(document.activeElement)) {
    // user is typing in chat, do not disrupt DOM
  }

  // 1. Target the exact "Reels" carousel header as seen in the user screenshot!
  // Any span/heading that contains text "Reels"
  const allTextNodes = document.querySelectorAll('span, h2, h3, h4, div[role="heading"]');
  for (let i = 0; i < allTextNodes.length; i++) {
    const el = allTextNodes[i];
    if (isInsideChat(el)) continue;

    // Check if element has the literal text "Reels" or "Reels and short videos"
    const text = el.textContent?.trim();
    if (text === 'Reels' || text === 'Reels and short videos' || text === 'Suggested reels') {
      // Make sure it's the section header in feed, not some comment
      // Find the card container by walking up
      let parent = el;
      for (let step = 0; step < 10; step++) {
        if (!parent || parent === document.body) break;
        // Check if this parent looks like a feed card
        if (
          parent.getAttribute('data-pagelet')?.includes('FeedUnit') ||
          parent.getAttribute('role') === 'feed' ||
          parent.parentElement?.getAttribute('role') === 'feed' ||
          parent.classList.contains('x1lliihq') || // common FB feed wrapper
          (parent.parentElement && parent.parentElement.childElementCount > 3 && parent.getBoundingClientRect().height > 150)
        ) {
          // If we reached the feed container itself, take the child
          const target = parent.getAttribute('role') === 'feed' ? el.closest('[role="feed"] > div') : parent;
          if (target && !isInsideChat(target) && target !== document.body) {
            target.style.setProperty('display', 'none', 'important');
            target.setAttribute('data-reels-hidden', 'true');
            break;
          }
        }
        parent = parent.parentElement;
      }
    }
  }

  // 2. Target any card containing links with /reel/ or /reels/
  const reelLinks = document.querySelectorAll('a[href*="/reel/"], a[href*="/reels/"], a[href*="facebook.com/reel"]');
  for (let i = 0; i < reelLinks.length; i++) {
    const a = reelLinks[i];
    if (isInsideChat(a)) continue;

    // Walk up to find the card
    let parent = a;
    for (let step = 0; step < 12; step++) {
      if (!parent || parent === document.body) break;
      if (
        (parent.parentElement && parent.parentElement.getAttribute('role') === 'feed') ||
        parent.getAttribute('data-pagelet')?.includes('FeedUnit') ||
        parent.getAttribute('aria-posinset')
      ) {
        parent.style.setProperty('display', 'none', 'important');
        parent.setAttribute('data-reels-hidden', 'true');
        break;
      }
      parent = parent.parentElement;
    }
  }

  // 3. Remove Left Sidebar Reels link
  document.querySelectorAll('div[role="navigation"] a[href*="/reel"], div[role="navigation"] a[href*="/reels"]').forEach(el => {
    const item = el.closest('li, div[role="listitem"]') || el;
    item.style.setProperty('display', 'none', 'important');
  });
}

function purgeInstagramReels() {
  document.querySelectorAll('a[href*="/reel/"]').forEach(a => {
    if (a.closest('[role="dialog"]')) return;
    const article = a.closest('article, [role="presentation"]');
    if (article) article.style.setProperty('display', 'none', 'important');
  });

  document.querySelectorAll('a[href="/reels/"], a[href*="/reels"]').forEach(a => {
    const navItem = a.closest('li, div');
    if (navItem) navItem.style.setProperty('display', 'none', 'important');
  });
}

function runBlocker() {
  if (IS_FB) purgeFacebookReels();
  if (IS_IG) purgeInstagramReels();
}

// Run continuously with an interval AND mutation observer to guarantee nothing slips through
runBlocker();
setInterval(runBlocker, 500);

const observer = new MutationObserver(() => {
  runBlocker();
});

if (document.body) {
  observer.observe(document.body, { childList: true, subtree: true });
} else {
  document.addEventListener('DOMContentLoaded', () => {
    observer.observe(document.body, { childList: true, subtree: true });
  });
}
