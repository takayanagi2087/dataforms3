/**
 * @fileOverview {@link FieldListForm}クラスを記述したファイルです。
 */

'use strict';

import { HtmlTable } from '../../../htmltable/HtmlTable.js';
import { Form } from '../../../controller/Form.js';
import { Dialog } from '../../../controller/Dialog.js';


/**
 * @class FieldListForm
 *
 * @extends Form
 */
export class FieldListForm extends Form {
	private listQuery: boolean;
	private setFunc: ((json: string) => void) | null = null;

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.listQuery = true;
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		this.get("okButton")!.on("click", () => {
			this.onOk();
		});
		this.get("cancelButton")!.on("click", () => {
			this.onCancel();
		});
	}

	public override onCalc(jq: JQuery<HTMLElement> | null): void {
		logger.log("onCalc");
	}

	/**
	 * 指定したクラスからフィールドリストを取得します。
	 * @param p テーブルまたは問合せクラス。
	 */
	public async getFieldList(p: any): Promise<void> {
		logger.log("class=", p);
		this.listQuery = p.listQuery;
		this.setFunc = p.setFunc;
		const fieldList = this.getComponent("fieldList") as HtmlTable;
		fieldList.setTableData(p.conf);
		if (p.listQuery) {
			this.find(".listQuery").show();
			this.find(".editQuery").hide();
		} else {
			this.find(".listQuery").hide();
			this.find(".editQuery").show();
		}

		this.onCalc(null);
	}

	/**
	 * OKボタンの処理。
	 */
	protected onOk(): void {
		const fieldList = this.getComponent("fieldList") as HtmlTable;
		const list = fieldList.getTableData();
		const json = JSON.stringify(list);
		logger.log("setFunc=", this.setFunc);
		if (this.setFunc != null) {
			this.setFunc(json);
		}
		const dialog = this.parent as Dialog;
		dialog.close();
	}

	/**
	 * Cancelボタンの処理。
	 */
	protected onCancel(): void {
		const dialog = this.parent as Dialog;
		dialog.close();
	}
}