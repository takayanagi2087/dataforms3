/**
 * @fileOverview FieldClassSelectFieldクラスを記述したファイルです。
 */

'use strict';

// import { JsonResponse } from '../../response/JsonResponse.js';
// import { MessagesUtil } from '../../util/MessagesUtil.js';
// import { ValidationError } from '../../validator/ValidationError.js';
import { VarcharSingleSelectField } from '../../field/common/VarcharSingleSelectField.js';

declare const logger: any;

/**
 * @class FieldClassSelectField
 *
 * @extends VarcharSingleSelectField
 */
export class FieldClassSelectField extends VarcharSingleSelectField {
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
		//
		// フィールドのイベント処理
		//
		// this.get()でフィールドのjQueryオブジェクトの取得が可能です。
		//
		// 変更時のイベント処理
		/*
		this.get().on('change', () => {
			// TODO:必要な処理を実装してください。
		});
		*/

		// クリック時のイベント処理
		/*
		this.get().on('click', () => {
			// TODO:必要な処理を実装してください。
		});
		*/
	}

	/**
	 * 参照フィールドを選択可能にするかを判定します。
	 * @return 選択可能な場合true。
	 */
	public isRefFieldSelectable(): boolean {
		const sidx = this.get()!.prop('selectedIndex') as number;
		if (sidx >= 0) {
			if (this.optionList != null) {
				const list = this.optionList as any[];
				logger.log('sidx = ' + sidx);
				logger.log('fieldType = ' + list[sidx].type);
				if (list[sidx].type == null || list[sidx].type === 'summary' ||	list[sidx].type === 'datefunc') {
					return true;
				} else {
					return false;
				}
			} else {
				return false;
			}
		} else {
			return false;
		}
	}

	/**
	 * オプション設定フィールドを取得します。
	 * @return オプション設定フィールドの場合true。
	 */
	public isOption(): boolean {
		const sidx = this.get()!.prop('selectedIndex') as number;
		if (sidx >= 0) {
			if (this.optionList != null) {
				const list = this.optionList as any[];
				logger.log('sidx = ' + sidx);
				logger.log('fieldType = ' + list[sidx].type);
				if (list[sidx].type === 'datefunc' || list[sidx].type === 'sqlfunc') {
					return true;
				} else {
					return false;
				}
			} else {
				return false;
			}
		} else {
			return false;
		}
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
