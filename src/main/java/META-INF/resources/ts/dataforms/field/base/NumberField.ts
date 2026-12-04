/**
 * @fileOverview {@link NumberField}クラスを記述したファイルです。
 */

'use strict';

import { StringUtil } from '../../util/StringUtil.js';
import { NumberUtil } from '../../util/NumberUtil.js';
import { Field } from './Field.js';

/**
 * @class NumberField
 * 数値フィールドクラス。
 * <pre>
 * 各種数値フィールドの基底クラスです。
 * </pre>
 * @extends Field
 */
export class NumberField extends Field<number | null, number | string | null> {
	declare precision: number;
	declare scale: number;
	declare commaFormat: boolean;
	
	/**
	 * HTMLエレメントとの対応付けを行います。
	 * <pre>
	 * focus, blurイベント処理を登録し、カンマの付け外しを行います。
	 * </pre>
	 */
	public override attach(): void {
		super.attach();
		const el = this.get();
		// 右寄せに設定.
		el!.css("text-align", "right");
		// focusイベント処理を登録
		el!.on("focus", () => {
			if (this.commaFormat) {
				let v = el!.val() as string;
				v = this.delComma(v);
				el!.val(v);
			}
		});
		// blurイベント処理を登録.
		el!.on("blur", () => {
			let v = el!.val() as string;
			v = StringUtil.fullToHalf(v);
			v = this.adjustScale(v);
			el!.val(v);
			if (this.commaFormat) {
				v = el!.val() as string;
				v = this.addComma(v);
				el!.val(v);
			}
		});
		this.backupStyle();
	}

	/**
	 * 3桁ごとにカンマを追加するします。
	 * @param v 数値文字列。
	 * @returns カンマを追加した文字列。
	 */
	protected addComma(v: string): string {
		return NumberUtil.addComma(v);
	}

	/**
	 * カンマを削除します。
	 * @param v カンマを含む文字列。
	 * @returns カンマを削除した文字列。
	 */
	protected delComma(v: string): string {
		return NumberUtil.delComma(v);
	}

	/**
	 * 小数点以下の桁数を調節します。
	 * @param v 値。
	 * @return 小数点以下の桁数を調整した文字列。
	 */
	protected adjustScale(v: string | null): string {
		// 数値に変換できなければ、そのままの文字列.
		if (v == null) {
			return "";
		}
		if (v == null || v === "" || isNaN(Number(v))) {
			return v;
		}
		let value = v.toString();
		if (this.scale > 0) {
			if (value.indexOf(".") < 0) {
				value += ".";
			}
			for (let i = 0; i < this.scale; i++) {
				value += "0";
			}
			const pp = value.indexOf(".");
			if (pp >= 0) {
				value = value.substring(0, pp + this.scale + 1);
			}
		} else {
			const pp = value.indexOf(".");
			if (pp >= 0) {
				value = value.substring(0, pp);
			}
		}
		return value;
	}

	/**
	 * 値を設定します。
	 * @param value 設定値。
	 */
	public override setValue(value: number | string | null): void {
		if (value == null) {
			super.setValue("");
		} else {
			let v: string = "";
			if (typeof value === "number") {
				v = String(value);
			} else {
				v = value;
			}
			v = this.adjustScale(v);
			if (this.commaFormat && v != null) {
				v = this.addComma(v);
			}
			super.setValue(v);
		}
	}

	/**
	 * 値を取得します。
	 * @return 値。
	 */
	public override getValue(): number | null {
		const ret = this.get()!.val();
		const r = parseFloat(this.delComma(String(ret)));
		if (isNaN(r)) {
			return null;
		} else {
			return r;
		}
	}

	/**
	 * マップ中の対応フィールドを比較します。
	 * @param a 比較対象のマップ1。
	 * @param b 比較対象のマップ2。
	 * @returns 比較結果。
	 */
	public override comp(a: Record<string, unknown>, b: Record<string, unknown>): number {
		let ret = 0;
		if (parseFloat(String(a[this.id])) < parseFloat(String(b[this.id]))) {
			ret = -1;
		} else if (parseFloat(String(a[this.id])) > parseFloat(String(b[this.id]))) {
			ret = 1;
		}
		return ret;
	}

}
