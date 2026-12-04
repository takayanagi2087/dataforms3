/**
 * @fileOverview {@link DateTimeField}クラスを記述したファイルです。
 */

import { SimpleDateFormat } from '../../util/SimpleDateFormat.js';
import { Field } from './Field.js';


/**
 * @class DateTimeField
 *
 * 日付/時刻フィールドクラス。
 * <pre>
 * 日付/時刻フィールドの基底クラスです。
 * </pre>
 * @extends Field
 */
export class DateTimeField extends Field<Date | null, Date | string | null> {
	protected displayFormat: string;
	protected editFormat: string;

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.displayFormat = '';
		this.editFormat = '';
	}

	/**
	 * 日付の表示フォーマットを指定します。
	 * @param displayFormat 表示時のフォーマット。
	 * @param editFormat 編集時のフォーマット。
	 */
	public setFormat(displayFormat: string, editFormat: string): void {
		this.displayFormat = displayFormat;
		this.editFormat = editFormat;
		this.get()!.on("focus", (ev) => {
			this.toEditFormat($(ev.currentTarget));
		});
		this.get()!.on("blur", (ev) => {
			this.toDisplayFormat($(ev.currentTarget));
		});
	}

	/**
	 * 日付を編集フォーマットに変更します。
	 * @param f テキストフィールド。
	 */
	protected toEditFormat(f: JQuery): void {
		const v = f.val();
		const fmt = new SimpleDateFormat(this.displayFormat);
		const efmt = new SimpleDateFormat(this.editFormat);
		const ev = fmt.parse(v as string);
		if (ev != null) {
			f.val(efmt.format(ev));
		}
	}

	/**
	 * 日付を表示フォーマットに変更します。
	 * @param f テキストフィールド。
	 */
	protected toDisplayFormat(f: JQuery): void {
		const v = f.val();
		const fmt = new SimpleDateFormat(this.displayFormat);
		const efmt = new SimpleDateFormat(this.editFormat);
		const ev = efmt.parse(v as string);
		if (ev != null) {
			f.val(fmt.format(ev));
		}
	}

	/**
	 * 親フォームのonCalcメソットを呼び出します。
	 * @param f フィールド。
	 */
	protected override callOnCalc(f: JQuery): void {
		this.toDisplayFormat(f);
		super.callOnCalc(f);
	}

	/**
	 * 値を設定します。
	 * @param date Date型または日付形式の文字列。
	 */
	public override setValue(date: Date | string | null): void {
		if (date instanceof Date) {
			const fmt = new SimpleDateFormat(this.displayFormat);
			super.setValue(fmt.format(date));
		} else {
			super.setValue(date);
		}
	}

	/**
	 * 値を取得します。
	 * @returns 値(日付形式)。
	 */
	public override getValue(): Date | null {
		const v = super.getValue() as string | null;
		if (v != null && v.length > 0) {
			logger.log('getValue()=' + v);
			const dfmt = new SimpleDateFormat(this.displayFormat);
			let ret = dfmt.parse(v);
			if (ret == null) {
				const efmt = new SimpleDateFormat(this.editFormat);
				ret = efmt.parse(v);
			}
			return ret;
		} else {
			return null;
		}
	}
}
