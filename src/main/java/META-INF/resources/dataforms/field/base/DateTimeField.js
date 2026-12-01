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
export class DateTimeField extends Field {
    displayFormat;
    editFormat;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.displayFormat = '';
        this.editFormat = '';
    }
    /**
     * 日付の表示フォーマットを指定します。
     * @param displayFormat 表示時のフォーマット。
     * @param editFormat 編集時のフォーマット。
     */
    setFormat(displayFormat, editFormat) {
        this.displayFormat = displayFormat;
        this.editFormat = editFormat;
        this.get().on("focus", (ev) => {
            this.toEditFormat($(ev.currentTarget));
        });
        this.get().on("blur", (ev) => {
            this.toDisplayFormat($(ev.currentTarget));
        });
    }
    /**
     * 日付を編集フォーマットに変更します。
     * @param f テキストフィールド。
     */
    toEditFormat(f) {
        const v = f.val();
        const fmt = new SimpleDateFormat(this.displayFormat);
        const efmt = new SimpleDateFormat(this.editFormat);
        const ev = fmt.parse(v);
        if (ev != null) {
            f.val(efmt.format(ev));
        }
    }
    /**
     * 日付を表示フォーマットに変更します。
     * @param f テキストフィールド。
     */
    toDisplayFormat(f) {
        const v = f.val();
        const fmt = new SimpleDateFormat(this.displayFormat);
        const efmt = new SimpleDateFormat(this.editFormat);
        const ev = efmt.parse(v);
        if (ev != null) {
            f.val(fmt.format(ev));
        }
    }
    /**
     * 親フォームのonCalcメソットを呼び出します。
     * @param f フィールド。
     */
    callOnCalc(f) {
        this.toDisplayFormat(f);
        super.callOnCalc(f);
    }
    /**
     * 値を設定します。
     * @param date Date型または日付形式の文字列。
     */
    setValue(date) {
        if (date instanceof Date) {
            const fmt = new SimpleDateFormat(this.displayFormat);
            super.setValue(fmt.format(date));
        }
        else {
            super.setValue(date);
        }
    }
    /**
     * 値を取得します。
     * @returns 値(日付形式)。
     */
    getValue() {
        const v = super.getValue();
        if (v != null && v.length > 0) {
            logger.log('getValue()=' + v);
            const dfmt = new SimpleDateFormat(this.displayFormat);
            let ret = dfmt.parse(v);
            if (ret == null) {
                const efmt = new SimpleDateFormat(this.editFormat);
                ret = efmt.parse(v);
            }
            return ret;
        }
        else {
            return null;
        }
    }
}
