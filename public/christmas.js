// Seasonal touches, by the visitor's local date:
// - Christmas decorations until the end of 31 December 2026
// - a "Happy New Year" note from 1 January until the end of 7 January 2027
// Then the site is back to normal by itself. To use them again, change the dates.
// (Month numbers start at 0, so 11 is December and 0 is January.)
// To preview the New Year note early, add #new-year to the home page address and refresh.
(function () {
  var now = new Date();
  var christmasStart = new Date(2026, 11, 1);
  var newYear = new Date(2027, 0, 1);
  var newYearEnd = new Date(2027, 0, 8);
  var page = document.documentElement.classList;
  if (location.hash === '#new-year' || (now >= newYear && now < newYearEnd)) page.add('new-year');
  else if (now >= christmasStart && now < newYear) page.add('christmas');
})();
