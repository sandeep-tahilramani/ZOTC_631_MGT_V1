sap.ui.controller("ZOTC_631_MGT_V1.ext.controller.ObjectPageExt", {

	onInit: function () {
		this.extensionAPI.attachPageDataLoaded(function (x) {
			// Refresh Message Table
			var OMessageTable = this.byId(
				"ZOTC_631_MGT_V1::sap.suite.ui.generic.template.ObjectPage.view.Details::ZC_631_MAGENTO_SO--idMSG::Table");
			OMessageTable.rebindTable(true)
		}.bind(this));

	}
});