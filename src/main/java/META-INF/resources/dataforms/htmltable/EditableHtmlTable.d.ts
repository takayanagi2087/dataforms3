/**
 * @fileOverview {@link EditableHtmlTable}クラスを記述したファイルです。
 */
import { HtmlTable } from './HtmlTable.js';
type TableRowData = Record<string, any>;
/**
 * @class EditableHtmlTable
 * 編集可能なHTMLテーブルクラス。
 * <pre>
 * 行の追加、削除、ドラックによる順序変更をサポートします。
 * </pre>
 * @extends HtmlTable
 */
export declare class EditableHtmlTable extends HtmlTable {
    readonly: boolean;
    sortable: boolean;
    sortableSwitching: boolean;
    /**
     * 各エレメントとの対応付け.
     */
    attach(): void;
    /**
     * ソート切替モードかどうがの判定を行います。
     *
     * @reutrns ソート切替モードの場合true。
     */
    private isSortableSwitching;
    /**
     * 行入替機能を有効にします。
     *
     */
    private enableSortable;
    /**
     * 行入替機能を無効にします。
     *
     */
    private disableSortable;
    /**
     * ロック処理時のソート設定の制御。
     */
    private lockSortable;
    /**
     * 行入替可能なテーブルに設定します。
     */
    private makeSortable;
    /**
     * ソートはサポートしない。
     * @param col ソート対象カラム。
     * @returns 常にnull。
     */
    sortTable(col: JQuery): null;
    /**
     * 「+」「-」ボタンの表示/非表示.
     * @param lk 非表示にする場合true.
     */
    private lockEditButton;
    /**
     * テーブル中のフィールドのロック/アンロックを行う.
     * @param lk ロックする場合true.
     */
    lockFields(lk: boolean): void;
    /**
     * 各行のid中のインデックスを整列する.
     */
    protected resetIdIndex(): void;
    /**
     * 行追加時に呼び出されるメソッドです。
     * <pre>
     * 行中のボタンなどにイベント処理を登録します。
     * </pre>
     * @param rowid 設定する行のID('tableid[idx]'形式)。
     */
    protected onAddTr(rowid: string): void;
    /**
     * 行を追加します。
     * @param rowinfo 追加ボタンまたは追加する行。
     * <pre>
     * 	rowinfoには挿入する行のElementまたはjQueryオブジェクトまたは行のインデックス値を指定します。
     * 	rowinfoにnullを設定すると最終行に追加されます。
     * </pre>
     */
    protected addRow(rowinfo: HTMLElement | JQuery | number | null): void;
    /**
     * 行を削除します。
     * @param btn 削除ボタン。
     */
    protected deleteRow(btn: HTMLElement): void;
    /**
     * 行番号等を設定し直します。
     * <pre>
     * 行番号(no),ソート順(sortOrder)の振り直しを行います。
     * </pre>
     */
    private resetRowNo;
    /**
     * テーブルに対するテータ設定を行います。
     * @param list テーブルデータ。
     */
    setTableData(list: TableRowData[] | null): void;
    /**
     * 必須マークを設定します。
     */
    setRequiredMark(): void;
}
export {};
//# sourceMappingURL=EditableHtmlTable.d.ts.map