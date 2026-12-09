/**
 * @fileOverview {@link CalendarField}クラスを記述したファイルです。
 */
import { Field } from '../field/base/Field.js';
interface CalendarDateInfo {
    date: string;
    [key: string]: unknown;
}
interface CalendarInfo {
    monthYear: string;
    dateList: CalendarDateInfo[];
    [key: string]: unknown;
}
/**
 * @class CalendarField
 *
 * @extends Field
 */
export declare class CalendarField extends Field<Date | null, Date | string | null> {
    #private;
    /**
     * カレンダーのHTML。
     */
    calendarHtml: string;
    /**
     * 日付フォーマットのメッセージキー。
     */
    dateFormat: string;
    /**
     * 曜日の文字列リスト。
     */
    weekList: string[];
    /**
     * 年月日。
     */
    private dateValue;
    /**
     * カレンダー情報。
     */
    private calendarInfoValue;
    get calendarInfo(): CalendarInfo | null;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 各TDのイベント処理を登録します。
     */
    protected setupTd(): void;
    /**
     * 日付を選択します。
     * @param d 日付。
     */
    selectDate(d: string | null): void;
    /**
     * カレンダーのセルのクリックイベント処理。
     * @param ev イベント処理。
     */
    protected onClickCell(ev: JQuery.TriggeredEvent): void;
    /**
     * カレンダーのセルのダブルクリックイベント処理。
     * @param ev イベント処理。
     */
    protected onDblClickCell(ev: JQuery.TriggeredEvent): void;
    /**
     * 前の月を表示。
     */
    protected onPrevMonth(): Promise<void>;
    /**
     * 次の月を表示。
     */
    protected onNextMonth(): Promise<void>;
    /**
     * 日付毎の表示内容を取得します。
     * <pre>
     * このメソッドをオーバーライドしてアプリケーション毎の表示内容を作成してください。
     * </pre>
     * @param dateInfo 日付毎の情報。
     */
    protected getDateContents(dateInfo: CalendarDateInfo): string;
    /**
     * 日付セルに設定するHTMLテキストを取得します。
     * @param idx セルインデックス。
     * @param dateInfo 日付情報。
     */
    protected getDateCellHtml(idx: number, dateInfo: CalendarDateInfo): string;
    /**
     * カレンダーに表示する情報を取得します。
     * <pre>
     * 指定日付以外のパラメータが必要な場合、
     * このメソッドをオーバーライドしてください。
     * </pre>
     * @param dateValue 日付情報。
     * @returns カレンダーに表示する情報。
     */
    protected getCalenderInfo(dateValue: string): Promise<any>;
    update(): Promise<void>;
    /**
     * 内容の再描画を行います。
     */
    protected updateContents(): void;
    /**
     * 日付を設定します。
     * @param v 日付。
     */
    setValue(v: Date | string | null): Promise<void>;
    /**
     * 値を取得します。
     * @return 値の取得。
     */
    getValue(): Date | null;
}
export {};
//# sourceMappingURL=CalendarField.d.ts.map