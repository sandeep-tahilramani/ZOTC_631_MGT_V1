sap.ui.controller("ZOTC_631_MGT_V1.ext.controller.ListReportExt", {
	onInit: function () {
		this.getView().byId("listReport").setProperty("useExportToExcel", true);
	},
	onClickActionZC_631_MAGENTO_SO1: function (oEvent) {
		var sMessage = "Are you sure you want to Reset?";
		var sFunctionImport = "/Reset";
		this._fnShowConfirmationPopup(sMessage, sFunctionImport);
	},
	onClickActionZC_631_MAGENTO_SO2: function (oEvent) {
		var sMessage = "Are you sure you want to Reprocess?";
		var sFunctionImport = "/Reprocess";
		this._fnShowConfirmationPopup(sMessage, sFunctionImport);
	},
	onClickActionZC_631_MAGENTO_SO3: function (oEvent) {
		var sMessage = "Are you sure you want to Delete?";
		var sFunctionImport = "/Delete";
		this._fnShowConfirmationPopup(sMessage, sFunctionImport);
	},
	_fnShowConfirmationPopup: function (sMessage, sFunctionImport) {
		var that = this;
		sap.m.MessageBox.show(
			sMessage, {
				icon: sap.m.MessageBox.Icon.INFORMATION,
				title: "Confirmation",
				actions: [sap.m.MessageBox.Action.YES, sap.m.MessageBox.Action.NO],
				onClose: function (oAction) {
					if (oAction === sap.m.MessageBox.Action.YES) {
						that._fnTriggerFunctionImport(sFunctionImport);
					} else {
						return;
					}
				}
			}
		);
	},
	_fnTriggerFunctionImport: function (sFunctionImport) {
		var that = this;
		var oTable = this.extensionAPI.getSelectedContexts(); // Fiori Elements API

		if (oTable.length === 0) {
			sap.m.MessageBox.warning("Please select a row first.");
			return;
		}
		var oSelectedObject = oTable[0].getObject(); // Get the first selected row

		var oModel = this.getView().getModel();

		// Set busy before the call
		this.getView().setBusy(true);

		oModel.callFunction(sFunctionImport, {
			method: "POST",
			urlParameters: {
				WebOrdNo: oSelectedObject.WebOrdNo,
				CustPo: oSelectedObject.CustPo,
				Vbeln: oSelectedObject.Vbeln
			},
			success: function (oData, response) {
				//	sap.m.MessageToast.show("Function executed successfully!");
				that.getView().setBusy(false);
				sap.m.MessageToast.show(JSON.parse(response.headers["sap-message"]).message);
				that.extensionAPI.refreshTable(); // Refreshes the whole page
			},
			error: function (oError) {
				that.getView().setBusy(false);
				var sMessage = "An unexpected error occurred.";

				try {
					var oErrorResponse = JSON.parse(oError.responseText);

					if (
						oErrorResponse &&
						oErrorResponse.error &&
						oErrorResponse.error.innererror &&
						oErrorResponse.error.innererror.errordetails &&
						oErrorResponse.error.innererror.errordetails.length > 0
					) {
						sMessage = oErrorResponse.error.innererror.errordetails[0].message;
					} else if (
						oErrorResponse &&
						oErrorResponse.error &&
						oErrorResponse.error.message &&
						oErrorResponse.error.message.value
					) {
						sMessage = oErrorResponse.error.message.value;
					}

					sap.m.MessageBox.error(sMessage);

				} catch (e) {
					sap.m.MessageBox.error("Failed to parse error response.");

				}

			}
		});
	}

});