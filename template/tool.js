'use strict';
// Everything that differs per tool and is needed in more than one place.
const TOOL = {
  id: '__ID__',          // name of the repository; also the prefix for everything stored in the browser
  version: '0.1.0',      // the release gets the same number, with a v in front
  file: '__FILE__',      // the finished program in dist/
  connect: __CONNECT__,  // addresses the tool gets data from; if empty, the browser blocks all internet once a file is open
};
if (typeof module !== 'undefined') module.exports = TOOL;
