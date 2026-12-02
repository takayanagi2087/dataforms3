/**
 * @fileOverview {@link PageScrollHtmlTable}クラスを記述したファイルです。
 */
import { HtmlTable } from './HtmlTable.js';
/**
 * @class PageScrollHtmlTable
 * ページスクロールHTMLテーブルクラス。
 * <pre>
 * 行の追加、削除、ドラックによる順序変更をサポートします。
 * </pre>
 * @extends HtmlTable
 */
export declare class PageScrollHtmlTable extends HtmlTable {
    additionalHtmlText: string;
    sortOrder: string;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * エレメントとの対応付け.
     */
    attach(): void;
    /**
     * ページャー関連のコンポートネントにユニークなIDを設定します。
     * @param fid フィールドID。
     */
    private setPageControllerRealId;
    /**
     * ソート順の情報を取得します。
     * @return ソート順情報。
     */
    private getSortOrder;
    /**
     * ソートを行います。
     * @param col ソートするカラム。.
     *
     */
    sortTable(col: JQuery<HTMLElement>): void;
}
//# sourceMappingURL=PageScrollHtmlTable.d.ts.map