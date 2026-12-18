/**
 * @fileOverview {@link WebResourceQueryResultForm}クラスを記述したファイルです。
 */

'use strict';

import { HtmlTable } from '../../../htmltable/HtmlTable.js';
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
import { Form } from '../../../controller/Form.js';
import { Dialog } from '../../../controller/Dialog.js';

interface WebResourceQueryResultRow {
	className: string;
	webReourcePath: string;
	webComponentType: string;
	htmlStatus: string;
	javascriptStatus: string;
	javascriptClass: string;
}

interface WebResourceQueryResultData {
	queryResult: WebResourceQueryResultRow[] | null;
	[key: string]: unknown;
}

/**
 * @class WebResourceQueryResultForm
 * Webリソース検索フォームクラス。
 * <pre>
 * 指定されたページ中のWebコンポーネントを検索するためのフォームです。
 * </pre>
 * @extends QueryResultForm
 */
export class WebResourceQueryResultForm extends QueryResultForm {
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
	}

	/**
	 * 問い合わせ結果を表示します。
	 * @param result 問い合わせ結果。
	 */
	public override setFormData(result: WebResourceQueryResultData): void {
		super.setFormData(result);
		const queryResult = result.queryResult;
		const table = this.getComponent("queryResult") as HtmlTable;
		if (queryResult != null) {
			for (let i = 0; i < queryResult.length; i++) {
				const id = "queryResult[" + i + "].className";
				this.get(id)!.on("click", (ev) => {
					const classname = table.getSameRowField($(ev.currentTarget), "className").html();
					const webReourcePath = table.getSameRowField($(ev.currentTarget), "webReourcePath").val();
					const webComponentType = table.getSameRowField($(ev.currentTarget), "webComponentType").val();
					const htmlStatus = table.getSameRowField($(ev.currentTarget), "htmlStatus").val();
					const javascriptStatus = table.getSameRowField($(ev.currentTarget), "javascriptStatus").val();
					const javascriptClass = table.getSameRowField($(ev.currentTarget), "javascriptClass").val();

					const data: Record<string, unknown> = {};
					data.className = classname;
					data.htmlPath = webReourcePath + ".html";
					data.javascriptPath = webReourcePath + ".js";
					data.webComponentType = webComponentType;
					data.htmlStatus = htmlStatus;
					data.javascriptStatus = javascriptStatus;
					data.javascriptClass = javascriptClass;

					const dlg = currentPage.getComponent("webResourceDialog") as Dialog;
					const f = dlg.getComponent("webResourceForm") as Form;
					data.fieldLayout = f.getFieldValue("fieldLayout");
					data.webSourcePath = f.getFieldValue("webSourcePath");
					f.setFormData(data);
					dlg.showModal({ width: 850 });
				});
			}
		}
	}
}
