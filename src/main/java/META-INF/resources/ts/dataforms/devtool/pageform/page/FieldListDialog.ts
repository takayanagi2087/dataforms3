/**
 * @fileOverview {@link FieldListDialog}クラスを記述したファイルです。
 */

'use strict';

import { FieldListForm } from "./FieldListForm.js";
import { Dialog } from "../../../controller/Dialog.js";

/**
 * @class FieldListDialog
 *
 * @extends Dialog
 */
export class FieldListDialog extends Dialog {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
	}

	/**
	 * ダイアログを表示します。
	 * @param modal モーダル表示の場合true。
	 * @param p 追加プロパティ。
	 *
	 */
	public override show(modal: boolean, p: Record<string, unknown>): void {
		super.show(modal, p);
		const fieldListForm = this.getComponent("fieldListForm") as FieldListForm;
		logger.log("fieldListForm=", fieldListForm);
		logger.log("p=", p);
		void fieldListForm.getFieldList(p);
	}
}