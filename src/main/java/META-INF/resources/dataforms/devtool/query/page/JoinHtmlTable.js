/**
 * @fileOverview {@link JoinHtmlTable}クラスを記述したファイルです。
 */
'use strict';
import { EditableHtmlTable } from "../../../htmltable/EditableHtmlTable.js";
/**
 * @class JoinHtmlTable
 *
 * @extends EditableHtmlTable
 */
export class JoinHtmlTable extends EditableHtmlTable {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
    /**
     * 各行のid中のインデックスを整列する.
     */
    resetIdIndex() {
        super.resetIdIndex();
        for (let i = 0; i < this.getRowCount(); i++) {
            const af = this.getRowField(i, "aliasName");
            const alias = af.getValue();
            if (alias != null && /j[0-9]+/.test(alias)) {
                af.setValue("");
            }
        }
        for (let i = 0; i < this.getRowCount(); i++) {
            const af = this.getRowField(i, "aliasName");
            const alias = af.getValue();
            if (alias == null || alias.length == 0) {
                af.setValue("j" + i);
            }
        }
    }
}
