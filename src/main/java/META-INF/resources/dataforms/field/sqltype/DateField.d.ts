/**
 * @fileOverview {@link DateField}クラスを記述したファイルです。
 */
import { DateTimeField } from '../base/DateTimeField.js';
/**
 * @class DateField
 * Date型フィールドクラス。
 * <pre>
 * </pre>
 * @extends DateTimeField
 */
export declare class DateField extends DateTimeField {
    /**
     * DatePicker利用フラグ。
     */
    datepickerEnabled: boolean;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 各種フォーマットの設定と、Datapickerの設定を行います。
     * </pre>
     */
    attach(): void;
    /**
     * Datepickerで日付を選択したときに呼び出されます。
     * @param datetext 日付テキスト。
     * @param inst Datepickerのインスタンス。
     */
    protected onSelect(datetext: string, inst: unknown): void;
    /**
     * Datepickerで年月を変更したときに呼び出されます。
     * @param year 年。
     * @param month 月。
     * @param inst Datepickerのインスタンス。
     */
    protected onChangeMonth(year: number, month: number, inst: unknown): void;
    /**
     * 各日付毎にスタイルを返します。
     * @param date 日付。
     * @return [選択可否, CSSクラス名, ツールチップ]。
     */
    protected beforeShowDay(date: Date): [boolean, string];
    protected beforeShow(input: Element, inst: unknown): void;
    /**
     * Datepickerの設定を行います。
     */
    protected setDatepicker(): void;
    /**
     * 日付を表示フォーマットに変換します。
     * @param value 日付のlong値.
     * @returns 変換結果.
     */
    protected getFormatedText(value: string | number | null): string | null;
    /**
     * INPUTまたはSELECTタグの場合の値設定を行います。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setInputValue(comp: JQuery, value: string | number | null): void;
    /**
     * SPAN等の表示用タグへの値設定を行います。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setTextValue(comp: JQuery, value: string | number | null): void;
    /**
     * フィールドのIDが変更された場合呼び出されます。
     * <pre>
     * EditableHtmlTableの場合、行追加/削除やソートによって、各フィールドのIDが変化します。
     * DateFieldはIDが変わると、datepickerの動作がおかしくなるため、このメソッドで、datepickerを再作成を行います。
     * </pre>
     */
    onIdChange(): void;
    /**
     * フィールドが削除された場合呼び出されます。
     * <pre>
     * HtmlTableのデータ更新時やEdiatableHtmlTableの行削除時等フィールドが、削除されるタイミングで
     * 呼び出されます。通常イベントハンドラ等の削除を行います。
     * DateFieldの場合datepickerを削除します。
     * </pre>
     */
    onDestroy(): void;
    /**
     * フィールドのロックを行う。
     * <pre>
     * ボタンの表示/非表示制御を追加します。
     * </pre>
     */
    lock(lk: boolean): void;
}
//# sourceMappingURL=DateField.d.ts.map