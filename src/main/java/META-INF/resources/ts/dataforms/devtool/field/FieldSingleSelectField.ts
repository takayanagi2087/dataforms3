/**
 * @fileOverview FieldSingleSelectFieldクラスを記述したファイルです。
 */

'use strict';

// import { JsonResponse } from '../../response/JsonResponse.js';
// import { MessagesUtil } from '../../util/MessagesUtil.js';
// import { ValidationError } from '../../validator/ValidationError.js';
import { VarcharSingleSelectField } from '../../field/common/VarcharSingleSelectField.js';
import { TableFieldHtmlTable } from '../query/page/TableFieldHtmlTable.js';


/**
 * @class FieldSingleSelectField
 *
 * @extends VarcharSingleSelectField
 */
export class FieldSingleSelectField extends VarcharSingleSelectField {
	/**
	 * 自動オプション取得。
	 */
	declare autoOption: boolean;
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
		if (this.autoOption) {
			this.get()!.on('focus', (ev: JQuery.FocusEvent): void => {
				this.setEventId(ev);
				logger.log('this.id=' + this.id);
				const v = this.getValue();
				this.setOption();
				if (v != null) {
					super.setValue(v);
				}
			});
		}
	}

	/**
	 * 対応するテーブルフィールド情報を取得します。
	 */
	public getTableFieldInfo(): any {
		const tbl = this.getParentForm().getComponent('tableFieldList') as TableFieldHtmlTable;
		logger.log('tbl=', tbl);
		return tbl.getTableFieldInfo(this.get()!.val() as string);
	}

	/**
	 * テーブルフィールドの選択肢を設定します。
	 */
	private setOption(): void {
		const tbl = this.getParentForm().getComponent('tableFieldList') as TableFieldHtmlTable;
		logger.log('tbl=', tbl);
		const fclass = this.parent.getSameRowField(this, 'funcFieldClassName').getValue();
		const optlist = tbl.getFieldSelectOption(fclass);
		logger.log('fieldId=' + this.id);
		logger.log('optlist=', optlist);
		this.setOptionList(optlist);
	}

	/**
	 * 値の設定。
	 */
	public override setValue(v: any): void {
		if (this.autoOption) {
			this.setOption();
		}
		super.setValue(v);
	}

	// 独自のWebメソッドを呼び出す場合は、以下のコメントを参考にしてください。
	/**
	 * Webメソッドの呼び出しサンプル。
	 *
	 */
	/*
	async callWebMethod() {
		try {
			const method = this.getWebMethod('webMethod');
			const r = await method.execute(this.id + '=' + this.getValue());
			// TODO:応答情報を適切に処理してください。
			logger.dir(r);
		} catch (e) {
			currentPage.reportError(e);
		}
	}
	*/

	// フィールドの各種動作をカスタマイズするには以下のメソッドをオーバーライドしてください。
	/**
	 * autocompleteの選択時の処理を記述します。
	 */
	/*
	onAutocompleteSelected() {
		super.onAutocompleteSelected();
	}
	*/

	/**
	 * 関連データの更新後に呼び出されるメソッドです。
	 * @param data 関連データ。
	 */
	/*
	onUpdateRelationField(data) {
		super.onUpdateRelationField(data);
		// このフィールドが配置されたフォームのメソッドを呼び出す場合は以下の様にします。
		const form = this.getParentForm();
		if (typeof form.hogeFunc === 'function') {
			form.hogeFunc();
		}
	}
	*/
}
