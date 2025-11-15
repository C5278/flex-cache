sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demo/bookslist/test/integration/pages/ListOfBooksList",
	"demo/bookslist/test/integration/pages/ListOfBooksObjectPage"
], function (JourneyRunner, ListOfBooksList, ListOfBooksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demo/bookslist') + '/test/flpSandbox.html#demobookslist-tile',
        pages: {
			onTheListOfBooksList: ListOfBooksList,
			onTheListOfBooksObjectPage: ListOfBooksObjectPage
        },
        async: true
    });

    return runner;
});

