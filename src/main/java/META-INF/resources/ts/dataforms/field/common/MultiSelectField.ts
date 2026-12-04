/**
 * @fileOverview {@link MultiSelectField}クラスを記述したファイルです。
 */

import { SelectField } from './SelectField.js';

/**
 * @class MultiSelectField
 * 複数選択リストフィールドクラス。
 * <pre>
 * </pre>
 * @extends SelectField
 */
export class MultiSelectField extends SelectField<Array<string | number> | null, Array<string | number> | null>  {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * 対応するコンポーネントに値を設定します。
	 * <pre>
	 * 対応するのは、マルチ選択可能なselectまたは同一nameを持つチェックボックスです。
	 * </pre>
	 * @param value 値。
	 *
	 */
	public override setValue(value: Array<string | number> | null): void {
		const comp = this.get();
		if (comp != null) {
			if (comp.length > 0) {
				const tag = comp.prop('tagName');
				const type = comp.prop('type');
				if ('INPUT' === tag && type === 'checkbox') {
					// checkboxの対応.
					comp.each((_, el) => {
						const v = $(el).val();
						$(el).prop('checked', false);
						if (value != null) {
							
							for (let i = 0; i < value.length; i++) {
								if (v == value[i]) {
									$(el).prop('checked', true);
								}
							}
						}
					});
				} else if ('SELECT' === tag) {
					// マルチ選択リストボックスの設定.
					const opt = comp.find('option');
					opt.each((_, el) => {
						const v = $(el).val();
						$(el).prop('selected', false);
						if (value != null) {
							for (let i = 0; i < value.length; i++) {
								if (v == value[i]) {
									$(el).prop('selected', true);
								}
							}
						}
					});
				} else {
					this.setTextValue(comp, value);
				}
			}
		}
	}

	/**
	 * SPAN等の表示用タグへ値を設定します。
	 * @param comp コンポーネント。
	 * @param value 値。
	 */
	public override setTextValue(comp: JQuery, value: Array<string | number> | null): void {
		let v = '';
		if (value != null) {
			for (let i = 0; i < value.length; i++) {
				if (v.length > 0) {
					v += ',';
				}
				let iv: string | number = value[i];
				for (let j = 0; j < (this.optionList?.length ?? 0); j++) {
					if (value[i] == this.optionList![j].value) {
						iv = this.optionList![j].name;
						break;
					}
				}
				v += iv;
			}
		}
		comp.text(v);
	}

	/**
	 * 値を取得します。
	 * @return 値。
	 */
	public override getValue(): Array<string | number> | null {
		const comp = this.get();
		if (comp != null) {
			const tag = comp.prop('tagName');
			const type = comp.prop('type');
			let ret: Array<string | number> = [];
			if ('INPUT' === tag && 'checkbox' === type) {
				comp.each((_, el) => {
					if ($(el).prop('checked')) {
						ret.push($(el).val() as string | number);
					}
				});
			} else {
				const v = comp.val();
				if (Array.isArray(v)) {
					ret = v as Array<string | number>;
				} else if (v != null) {
					ret = [v as string | number];
				}
			}
			return ret;
		} else {
			return null;
		}
	}
}
