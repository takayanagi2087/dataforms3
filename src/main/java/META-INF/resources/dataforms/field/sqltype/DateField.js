/**
 * @fileOverview {@link DateField}クラスを記述したファイルです。
 */
import { MessagesUtil } from '../../util/MessagesUtil.js';
import { SimpleDateFormat } from '../../util/SimpleDateFormat.js';
import { DateTimeField } from '../base/DateTimeField.js';
/**
 * @class DateField
 * Date型フィールドクラス。
 * <pre>
 * </pre>
 * @extends DateTimeField
 */
export class DateField extends DateTimeField {
    /**
     * コンストラクタ。
     */
    constructor() {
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
    attach() {
        super.attach();
        const comp = this.get();
        if (!comp.prop('readonly')) {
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
    onSelect(datetext, inst) {
        logger.log('datetext=' + datetext + ',inst=' + String(inst));
        if (this.calcEventField) {
            const form = this.getParentForm();
            form.onCalc(this.get());
        }
        this.get().trigger("change");
    }
    /**
     * Datepickerで年月を変更したときに呼び出されます。
     * @param year 年。
     * @param month 月。
     * @param inst Datepickerのインスタンス。
     */
    onChangeMonth(year, month, inst) {
        logger.log('year=' + year + ', month=' + month + ', inst=', inst);
    }
    /**
     * 各日付毎にスタイルを返します。
     * @param date 日付。
     * @return [選択可否, CSSクラス名, ツールチップ]。
     */
    beforeShowDay(date) {
        // return this.beforeShowDay(date);
        return [true, ''];
    }
    beforeShow(input, inst) { }
    /**
     * Datepickerの設定を行います。
     */
    setDatepicker() {
        const datepickerFormat = MessagesUtil.getMessage('format.datepicker');
        const comp = this.get();
        const tag = comp.prop('tagName');
        const type = comp.prop('type');
        if (tag === 'INPUT' && type === 'text') {
            //			$(this.convertSelector("#" + this.selectorEscape(this.id))).datepicker({
            comp.datepicker({
                dateFormat: datepickerFormat,
                autoSize: true,
                showOn: 'button',
                buttonText: '...',
                changeYear: true,
                changeMonth: true,
                beforeShow: (input, inst) => {
                    this.beforeShow(input, inst);
                },
                beforeShowDay: (date) => {
                    return this.beforeShowDay(date);
                },
                // 年月の変更イベント
                onChangeMonthYear: (year, month, inst) => {
                    this.onChangeMonth(year, month, inst);
                    setTimeout(() => {
                        $('button.ui-datepicker-trigger').focus();
                    }, 10);
                },
                onSelect: (datetext, inst) => {
                    this.onSelect(datetext, inst);
                },
                onClose: () => { }
            });
        }
    }
    /**
     * 日付を表示フォーマットに変換します。
     * @param value 日付のlong値.
     * @returns 変換結果.
     */
    getFormatedText(value) {
        if (value != null) {
            const d = new Date(value);
            const displayFormat = MessagesUtil.getMessage('format.datefield');
            const fmt = new SimpleDateFormat(displayFormat);
            return fmt.format(d);
        }
        else {
            return value;
        }
    }
    /**
     * INPUTまたはSELECTタグの場合の値設定を行います。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setInputValue(comp, value) {
        const v = this.getFormatedText(value);
        if (v != null) {
            comp.val(v);
        }
        else {
            comp.val("");
        }
    }
    /**
     * SPAN等の表示用タグへの値設定を行います。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setTextValue(comp, value) {
        if (value == null) {
            comp.text('');
        }
        else {
            const v = this.getFormatedText(value);
            if (v != null) {
                comp.text(v);
            }
            else {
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
    onIdChange() {
        this.get().datepicker('destroy');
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
    onDestroy() {
        this.get().datepicker('destroy');
        super.onDestroy();
    }
    /**
     * フィールドのロックを行う。
     * <pre>
     * ボタンの表示/非表示制御を追加します。
     * </pre>
     */
    lock(lk) {
        super.lock(lk);
        const tbtn = this.get().next('.ui-datepicker-trigger:first');
        if (lk) {
            tbtn.hide();
        }
        else {
            tbtn.show();
        }
    }
}
