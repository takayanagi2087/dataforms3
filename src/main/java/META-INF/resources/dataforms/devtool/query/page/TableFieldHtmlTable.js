/**
 * @fileOverview {@link TableFieldHtmlTable}クラスを記述したファイルです。
 */
'use strict';
// import { JsonResponse } from '../../../response/JsonResponse.js';
// import { MessagesUtil } from '../../../util/MessagesUtil.js';
// import { ValidationError } from '../../../validator/ValidationError.js';
import { HtmlTable } from '../../../htmltable/HtmlTable.js';
/**
 * @class TableFieldHtmlTable
 *
 * @extends HtmlTable
 */
export class TableFieldHtmlTable extends HtmlTable {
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
     * フィールド選択チェックボックスのイベント処理を行います。
     * @param ck チェック。
     */
    checkAll(ck) {
        logger.log("checkAll ck=" + ck);
        if (this.tableData != null) {
            const map = {};
            for (let i = 0; i < this.tableData.length; i++) {
                logger.log("checkAll i=" + i);
                const selid = "tableFieldList[" + i + "].sel";
                const sel = this.find("#" + this.selectorEscape(selid));
                const fid = "tableFieldList[" + i + "].fieldId";
                const f = this.find("#" + this.selectorEscape(fid));
                const afid = "tableFieldList[" + i + "].alias";
                const af = this.find("#" + this.selectorEscape(afid));
                let id = f.text();
                if (af.text().length > 0) {
                    id = af.text();
                }
                if (map[id] == null) {
                    if (ck) {
                        sel.prop("checked", true);
                        map[id] = true;
                    }
                    else {
                        sel.prop("checked", false);
                    }
                }
            }
        }
    }
    /**
     * 選択肢として追加するか銅貨を判定します。
     * @param data テーブルフィールドリストの行。
     * @param fclass 関数フィールドクラス。
     * @return 追加対象の場合true。
     */
    addCheck(data, fclass) {
        if ("jp.dataforms.fw.field.sqlfunc.ExtractField" == fclass) {
            if (data.fieldType == "date"
                || data.fieldType == "time"
                || data.fieldType == "timestamp") {
                return true;
            }
            else {
                return false;
            }
        }
        else if ("jp.dataforms.fw.field.sqlfunc.DateAddField" == fclass) {
            if (data.fieldType == "date") {
                return true;
            }
            else {
                return false;
            }
        }
        else if ("jp.dataforms.fw.field.sqlfunc.TimestampAddField" == fclass) {
            if (data.fieldType == "timestamp") {
                return true;
            }
            else {
                return false;
            }
        }
        return true;
    }
    /**
     * フィールドの選択選択肢リストを作成します。
     * @param fclass 関数フィールドクラス。
     * @return 選択肢リスト。
     */
    getFieldSelectOption(fclass) {
        logger.log("fclass = " + fclass);
        const list = this.getTableData();
        const optlist = [];
        logger.log("tableFieldList=", list);
        for (let i = 0; i < list.length; i++) {
            if (fclass != null) {
                if (this.addCheck(list[i], fclass) == false) {
                    continue;
                }
            }
            const value = list[i].fieldId;
            const opt = {
                value: list[i].tableAlias + "." + value,
                name: list[i].tableAlias + "." + value + "(" + list[i].comment + ")",
                fieldType: list[i].fieldType,
                fieldClassName: list[i].fieldFullClassName,
                tableClassName: list[i].tableClassName
            };
            optlist.push(opt);
        }
        return optlist;
    }
    /**
     * テーブル参照IDからテーブルフィールド情報を取得します。
     * @param refId 参照フィールドID。
     * @return テーブルフィールド情報。
     */
    getTableFieldInfo(refId) {
        let ret = null;
        const list = this.getTableData();
        for (let i = 0; i < list.length; i++) {
            const id = list[i].tableAlias + "." + list[i].fieldId;
            if (id == refId) {
                ret = list[i];
                break;
            }
        }
        return ret;
    }
}
