// On page load (before images or CSS)
document.addEventListener("DOMContentLoaded", function (event) {

  // On first load, show home view
  showLoading("#main-content");

  $ajaxUtils.sendGetRequest(
    allCategoriesUrl,
    buildAndShowHomeHTML,
    true
  );
});


// Builds HTML for the home page based on categories array
// returned from the server.
function buildAndShowHomeHTML(categories) {

  // Load home snippet page
  $ajaxUtils.sendGetRequest(
    homeHtmlUrl,
    function (homeHtml) {

      // STEP 2: Choose a random category
      var chosenCategoryShortName =
        chooseRandomCategory(categories).short_name;

      // STEP 3: Insert the random category into home HTML
      var homeHtmlToInsertIntoMainPage = insertProperty(
        homeHtml,
        "randomCategoryShortName",
        "'" + chosenCategoryShortName + "'"
      );

      // STEP 4: Insert HTML into the main page
      insertHtml("#main-content", homeHtmlToInsertIntoMainPage);

    },
    false
  );
}
