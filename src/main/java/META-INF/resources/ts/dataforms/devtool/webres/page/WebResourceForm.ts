/**
 * @fileOverview {@link WebResourceForm}クラスを記述したファイルです。
 */

'use strict';

import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { Form } from '../../../controller/Form.js';
import { DataForms } from '../../../controller/DataForms.js';
import { Dialog } from '../../../controller/Dialog.js';

interface WebResourceFormData {
	htmlStatus: string;
	javascriptStatus: string;
	className: string;
	[key: string]: unknown;
}

/**
 * @class WebResourceForm
 * Webリソース作成フォームクラス。
 * @extends QueryForm
 */
export class WebResourceForm extends Form {
	/**
	 * TypeScriptフラグ。
	 */
	declare isTypeScript: boolean;
	
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントフォームとの対応付けを行います。
	 *
	 */
	public override attach(): void {
		super.attach();
		this.get("closeButton")!.on("click", () => {
			const dialog = this.parent as Dialog;
			dialog.close();
		});
		this.get("generateHtml")!.on("click", () => {
			void this.generateHtml();
		});
		this.get("generateJavascript")!.on("click", () => {
			void this.generateJavascript();
		});
	}

	/**
	 * フォームに対してデータを設定します。
	 * @param data 表示データ。
	 */
	public override setFormData(data: WebResourceFormData): void {
		logger.log("setFormData data = ", data);
		logger.log("this.isTypeScript = " + this.isTypeScript);
		data.typescriptFlag = this.isTypeScript ? "1" : "0";
		if (this.isTypeScript) {
			this.find("label[for='javascriptPath']").text("TypeScript");
			const jspath = data.javascriptPath as string | null;
			if (jspath != null) {
				data.javascriptPath = jspath.replace(/\.js$/, ".ts")
			}
		} else {
			this.find("label[for='javascriptPath']").text("JavaScript");
		}
		
		this.get("generateHtml")!.prop("checked", false);
		this.get("generateJavascript")!.prop("checked", false);
		super.setFormData(data);
		if (data.htmlStatus == "0" || data.htmlStatus == "1") {
			this.find(".htmlTr").show();
			this.get("generateHtmlButton")!.show();
			this.get("noFormContent")!.prop("checked", false);
			if (data.className.match(/Form$/) == null) {
				this.get("outputFormHtml")!.show();
				this.find("label.outputFormHtml").show();
			} else {
				this.get("outputFormHtml")!.hide();
				this.find("label.outputFormHtml").hide();
			}
		} else {
			this.find(".htmlTr").hide();
		}
		if (data.javascriptStatus == "0" || data.javascriptStatus == "1") {
			this.get("generateJavascriptButton")!.show();
		} else {
			this.get("generateJavascriptButton")!.hide();
		}
	}

	/**
	 * HTML作成を行います。
	 */
	public async generateHtml(): Promise<void> {
		try {
			const ret = await this.submit("generateHtml") as JsonResponse;
			const dataforms = this.parent as DataForms;
			dataforms.resetErrorStatus();
			if (ret.status == JsonResponse.SUCCESS) {
				const systemName = MessagesUtil.getMessage("message.systemname");
				await currentPage.alert(systemName, ret.result);
			} else if (ret.status == JsonResponse.INVALID) {
				dataforms.setErrorInfo(this.getValidationResult(ret), this);
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * javascriptの作成を行います。
	 */
	public async generateJavascript(): Promise<void> {
		try {
			const ret = await this.submit("generateJavascript") as JsonResponse;
			const dataforms = this.parent as DataForms;
			dataforms.resetErrorStatus();
			if (ret.status == JsonResponse.SUCCESS) {
				const systemName = MessagesUtil.getMessage("message.systemname");
				await currentPage.alert(systemName, ret.result);
			} else if (ret.status == JsonResponse.INVALID) {
				dataforms.setErrorInfo(this.getValidationResult(ret), this);
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}