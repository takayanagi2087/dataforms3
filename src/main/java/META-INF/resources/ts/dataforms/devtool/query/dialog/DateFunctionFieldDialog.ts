/**
 * @fileOverview {@link ExtractDialog}クラスを記述したファイルです。
 */

'use strict';

// import { JsonResponse } from '../../../response/JsonResponse.js';
// import { MessagesUtil } from '../../../util/MessagesUtil.js';
// import { ValidationError } from '../../../validator/ValidationError.js';
import { FieldSingleSelectField } from '../../field/FieldSingleSelectField.js';
import { DateFunctionFieldForm } from './DateFunctionFieldForm.js';
import { OkCancelDialog } from '../../../dialog/okcancel/OkCancelDialog.js';

/**
 * @class ExtractDialog
 *
 * @extends OkCancelDialog
 */
export class DateFunctionFieldDialog extends OkCancelDialog {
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
	 * モーダル表示処理。
	 * @param p パラメータ。
	 * @return 入力結果。
	 */
	public override async doModal(p: any): Promise<Record<string, unknown> | null > {
		const frm = this.getOkCancelForm() as DateFunctionFieldForm;
		frm.setFieldMode(p.fclass);
		const fldsel = frm.getComponent("refFieldId") as FieldSingleSelectField;
		fldsel.setOptionList(p.optlist);
		return await super.doModal(p);
	}
}
