/**
 * @fileOverview DbTableListHtmlTableクラスを記述したファイルです。
 */
import { HtmlTable } from '../../../htmltable/HtmlTable.js';
/**
 * @class DbTableListHtmlTable
 *
 * @extends HtmlTable
 */
export declare class DbTableListHtmlTable extends HtmlTable {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * ソートしたリストを取得します。
     * @return ソート結果リスト。
     */
    getSortedList(): any[];
    /**
     * ソートを行います。
     * @param col ラベルのエレメント。
     * @return ソート結果リスト。
     */
    sortTable(col: JQuery<HTMLElement>): void;
}
//# sourceMappingURL=DbTableListHtmlTable.d.ts.map