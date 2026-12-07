/**
 * @fileOverview {@link FieldListHtmlTable}クラスを記述したファイルです。
 */
'use strict';
import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';
/**
 * @class FieldListHtmlTable
 *
 * @extends EditableHtmlTable
 */
export class FieldListHtmlTable extends EditableHtmlTable {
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
     * 行追加時に呼び出されるメソッドです。
     *
     * @param rowid 設定する行のID('tableid[idx]'形式)。
     */
    onAddTr(rowid) {
        super.onAddTr(rowid);
        logger.log("rowid=" + rowid);
        const form = this.parent;
        const tpkgname = form.get("packageName").val();
        const pkg = this.get(rowid + ".packageName");
        const spkg = this.get(rowid + ".superPackageName");
        if (pkg.val().length == 0) {
            if (/^.+\.dao\.table$/.test(tpkgname)) {
                pkg.val(tpkgname.replace(/dao.table$/, "field"));
            }
            else {
                pkg.val(tpkgname.replace(/dao$/, "field"));
            }
        }
        if (spkg.val().length == 0) {
            spkg.val("jp.dataforms.fw");
        }
    }
}
