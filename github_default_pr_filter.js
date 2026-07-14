// ==UserScript==
// @name        Default PR filter - show my PRs
// @namespace   Violentmonkey Scripts
// @match       https://github.com/*
// @grant       none
// @version     1.0
// @author      -
// @description by default show only my PRs, including closed ones
// ==/UserScript==

const GITHUB_USERNAME = "wheybags";

const BARE_PULLS_REGEX = /^https:\/\/github\.com\/[^\/]+\/[^\/]+\/pulls\/?$/;
const PULLS_PATH_REGEX = /^https:\/\/github\.com\/[^\/]+\/[^\/]+\/pulls(\/|\?|$)/;

let prevUrl = null;

function redirectIfNeeded()
{
  const url = window.location.toString();

  if (BARE_PULLS_REGEX.test(url) && (prevUrl === null || !PULLS_PATH_REGEX.test(prevUrl)))
  {
    const query = `is:pr author:${GITHUB_USERNAME}`;
    const newUrl = url.replace(/\/?$/, "") + "?q=" + encodeURIComponent(query);
    window.location.replace(newUrl);
  }

  prevUrl = url;
}

setInterval(redirectIfNeeded, 500);
redirectIfNeeded();
