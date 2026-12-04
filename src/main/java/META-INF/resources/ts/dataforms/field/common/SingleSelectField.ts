/**
 * @fileOverview {@link SingleSelectField}クラスを記述したファイルです。
 */

import { SelectField } from './SelectField.js';

/**
 * @class SingleSelectField
 * 単一選択リストクラス。
 * <pre>
 * </pre>
 * @extends SelectField
 */
export class SingleSelectField<GET_TYPE = string | number | null, SET_TYPE = string | number | null> extends SelectField<GET_TYPE, SET_TYPE> {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * INPUTまたはSELECTタグへ値を設定します。
	 * @param comp 値を設定するコンポーネント。
	 * @param value 値。
	 */
	public override setInputValue(comp: JQuery, value: string): void {
		const tag = comp.prop('tagName');
		const type = comp.prop('type');
		if ('INPUT' === tag && 'radio' === String(type)) {
			comp.each((_, el) => {
				if ($(el).val() == value) {
					$(el).prop('checked', true);
				}
			});
		} else {
			comp.val(value);
		}
	}

	/**
	 * 値を取得します。
	 * @return 値。
	 */
	public override getValue(): GET_TYPE {
		const comp = this.get();
		if (comp != null) {
			const tag = comp.prop('tagName');
			const type = comp.prop('type');
			let ret: string | number | string[] | undefined = undefined;
			if ('INPUT' === tag && 'radio' === String(type)) {
				comp.each((_, el) => {
					if ($(el).prop('checked')) {
						ret = $(el)!.val();
					}
				});
			} else {
				ret = comp!.val();
			}
			if (typeof ret === "string" || typeof ret === "number") {
				// 単一選択なので文字列または数値のみを返す。
				return ret as GET_TYPE;
			} else {
				return null as GET_TYPE;
			}
		} else {
			return null as GET_TYPE;
		}
	}
}
