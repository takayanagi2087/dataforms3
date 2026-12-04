/**
 * @fileOverview TableClassNameFieldクラスを記述したファイルです。
 */

'use strict';

import { SimpleClassNameField } from '../../devtool/field/SimpleClassNameField.js';

/**
 * @class TableClassNameField
 *
 * @extends SimpleClassNameField
 */
export class TableClassNameField extends SimpleClassNameField {
	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
	}

	/**
	 * テーブルクラス名の更新時の処理。
	 */
	public override onUpdateRelationField(): void {
		super.onUpdateRelationField();
		if ((this.get()!.val() as string).length !== 0) {
			const form = this.getParentForm() as any;
			if (typeof form.getFieldList === 'function') {
				void form.getFieldList();
			}
		}
	}
}
