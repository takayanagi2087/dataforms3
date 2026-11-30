/**
 * @fileOverview {@link DateTimeField}クラスを記述したファイルです。
 */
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
export declare class DateTimeField extends Field {
    protected displayFormat: string;
    protected editFormat: string;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * 日付の表示フォーマットを指定します。
     * @param displayFormat 表示時のフォーマット。
     * @param editFormat 編集時のフォーマット。
     */
    setFormat(displayFormat: string, editFormat: string): void;
    /**
     * 日付を編集フォーマットに変更します。
     * @param f テキストフィールド。
     */
    toEditFormat(f: JQuery): void;
    /**
     * 日付を表示フォーマットに変更します。
     * @param f テキストフィールド。
     */
    toDisplayFormat(f: JQuery): void;
    /**
     * 親フォームのonCalcメソットを呼び出します。
     * @param f フィールド。
     */
    callOnCalc(f: JQuery): void;
    /**
     * 値を設定します。
     * @param date 値。
     */
    setValue(date: unknown): void;
    /**
     * 値を取得します。
     * @returns 値(日付形式)。
     */
    getValue(): Date | null;
}
//# sourceMappingURL=DateTimeField.d.ts.map