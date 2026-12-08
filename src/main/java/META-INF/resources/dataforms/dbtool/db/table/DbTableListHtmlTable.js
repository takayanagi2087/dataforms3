/**
 * @fileOverview DbTableListHtmlTableクラスを記述したファイルです。
 */
'use strict';
import { HtmlTable } from '../../../htmltable/HtmlTable.js';
/**
 * @class DbTableListHtmlTable
 *
 * @extends HtmlTable
 */
export class DbTableListHtmlTable extends HtmlTable {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
    /**
     * ソートしたリストを取得します。
     * @return ソート結果リスト。
     */
    getSortedList() {
        const list = super.getSortedList();
        for (let i = 0; i < list.length; i++) {
            const r = list[i];
            if (r !== undefined) {
                r.rowNo = i + 1;
            }
        }
        return list;
    }
    /**
     * ソートを行います。
     * @param col ラベルのエレメント。
     * @return ソート結果リスト。
     */
    sortTable(col) {
        super.sortTable(col);
        const form = this.parent;
        form.setTableEventHandler();
    }
}
