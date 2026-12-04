/**
 * @fileOverview {@link DateField}クラスを記述したファイルです。
 */

import { MessagesUtil } from '../../util/MessagesUtil.js';
import { SimpleDateFormat } from '../../util/SimpleDateFormat.js';
import { DateTimeField } from '../base/DateTimeField.js';

declare const logger: { log: (...args: unknown[]) => void };

/**
 * @class DateField
 * Date型フィールドクラス。
 * <pre>
 * </pre>
 * @extends DateTimeField
 */
export class DateField extends DateTimeField {
	/**
	 * DatePicker利用フラグ。
	 */
	declare datepickerEnabled: boolean;
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.displayFormat = MessagesUtil.getMessage('format.datefield');
		this.editFormat = MessagesUtil.getMessage('editformat.datefield');
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 * <pre>
	 * 各種フォーマットの設定と、Datapickerの設定を行います。
	 * </pre>
	 */
	public override attach(): void {
		super.attach();
		const comp = this.get();
		if (!comp!.prop('readonly')) {
			if (this.datepickerEnabled) {
				this.setDatepicker();
			}
			this.setFormat(this.displayFormat, this.editFormat);
		}
		this.backupStyle();
	}

	/**
	 * Datepickerで日付を選択したときに呼び出されます。
	 * @param datetext 日付テキスト。
	 * @param inst Datepickerのインスタンス。
	 */
	protected onSelect(datetext: string, inst: unknown): void {
		logger.log('datetext=' + datetext + ',inst=' + String(inst));
		if (this.calcEventField) {
			const form = this.getParentForm();
			form.onCalc(this.get());
		}
		this.get()!.trigger("change");
	}

	/**
	 * Datepickerで年月を変更したときに呼び出されます。
	 * @param year 年。
	 * @param month 月。
	 * @param inst Datepickerのインスタンス。
	 */
	protected onChangeMonth(year: number, month: number, inst: unknown): void {
		logger.log('year=' + year + ', month=' + month + ', inst=', inst);
	}

	/**
	 * 各日付毎にスタイルを返します。
	 * @param date 日付。
	 * @return [選択可否, CSSクラス名, ツールチップ]。
	 */
	protected beforeShowDay(date: Date): [boolean, string] {
		// return this.beforeShowDay(date);
		return [true, ''];
	}

	protected beforeShow(input: Element, inst: unknown): void {}

	/**
	 * Datepickerの設定を行います。
	 */
	protected setDatepicker(): void {
		const datepickerFormat = MessagesUtil.getMessage('format.datepicker');
		const comp = this.get();
		const tag = comp!.prop('tagName');
		const type = comp!.prop('type');
		if (tag === 'INPUT' && type === 'text') {
			//			$(this.convertSelector("#" + this.selectorEscape(this.id))).datepicker({
			(comp as any).datepicker({
				dateFormat: datepickerFormat,
				autoSize: true,
				showOn: 'button',
				buttonText: '...',
				changeYear: true,
				changeMonth: true,
				beforeShow: (input: Element, inst: unknown) => {
					this.beforeShow(input, inst);
				},
				beforeShowDay: (date: Date) => {
					return this.beforeShowDay(date);
				},
				// 年月の変更イベント
				onChangeMonthYear: (year: number, month: number, inst: unknown) => {
					this.onChangeMonth(year, month, inst);
					setTimeout(() => {
						$('button.ui-datepicker-trigger').focus();
					}, 10);
				},
				onSelect: (datetext: string, inst: unknown) => {
					this.onSelect(datetext, inst);
				},
				onClose: () => {}
			});
		}
	}

	/**
	 * 日付を表示フォーマットに変換します。
	 * @param value 日付のlong値.
	 * @returns 変換結果.
	 */
	protected getFormatedText(value: string | number | null): string | null {
		if (value != null) {
			const d = new Date(value);
			const displayFormat = MessagesUtil.getMessage('format.datefield');
			const fmt = new SimpleDateFormat(displayFormat);
			return fmt.format(d);
		} else {
			return value;
		}
	}

	/**
	 * INPUTまたはSELECTタグの場合の値設定を行います。
	 * @param comp 値を設定するコンポーネント。
	 * @param value 値。
	 */
	public override setInputValue(comp: JQuery, value: string | number | null): void {
		const v = this.getFormatedText(value);
		if (v != null) {
			comp.val(v);
		} else {
			comp.val("");
		}
	}

	/**
	 * SPAN等の表示用タグへの値設定を行います。
	 * @param comp 値を設定するコンポーネント。
	 * @param value 値。
	 */
	public override setTextValue(comp: JQuery, value: string | number | null): void {
		if (value == null) {
			comp.text('');
		} else {
			const v = this.getFormatedText(value);
			if (v != null) {
				comp.text(v);
			} else {
				comp.text("");
			}
		}
	}

	/**
	 * フィールドのIDが変更された場合呼び出されます。
	 * <pre>
	 * EditableHtmlTableの場合、行追加/削除やソートによって、各フィールドのIDが変化します。
	 * DateFieldはIDが変わると、datepickerの動作がおかしくなるため、このメソッドで、datepickerを再作成を行います。
	 * </pre>
	 */
	public override onIdChange(): void {
		(this.get() as any).datepicker('destroy');
		this.setDatepicker();
	}

	/**
	 * フィールドが削除された場合呼び出されます。
	 * <pre>
	 * HtmlTableのデータ更新時やEdiatableHtmlTableの行削除時等フィールドが、削除されるタイミングで
	 * 呼び出されます。通常イベントハンドラ等の削除を行います。
	 * DateFieldの場合datepickerを削除します。
	 * </pre>
	 */
	public override onDestroy(): void {
		(this.get() as any).datepicker('destroy');
		super.onDestroy();
	}

	/**
	 * フィールドのロックを行う。
	 * <pre>
	 * ボタンの表示/非表示制御を追加します。
	 * </pre>
	 */
	public override lock(lk: boolean): void {
		super.lock(lk);
		const tbtn = this.get()!.next('.ui-datepicker-trigger:first');
		if (lk) {
			tbtn.hide();
		} else {
			tbtn.show();
		}
	}
}