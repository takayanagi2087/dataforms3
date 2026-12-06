/**
 * @fileOverview {@link QueryGeneratorEditForm}クラスを記述したファイルです。
 */
'use strict';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { EditForm } from '../../../controller/EditForm.js';
/*
interface TableLike {
    getColumnField(name: string): string;
    getRowField(index: number, field: string): {
        getValue(): string | null;
        setValue(v: string): void;
    };
}
*/
/**
 * @class QueryGeneratorEditForm
 *
 * @extends EditForm
 */
export class QueryGeneratorEditForm extends EditForm {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        this.get("selectAll").on("click", (ev) => {
            logger.log("selectAll");
            if (this.mode == "confirm") {
                return false;
            }
            const tableFieldList = this.getComponent("tableFieldList");
            const ck = $(ev.currentTarget).prop("checked");
            tableFieldList.checkAll(ck);
            this.setSelectButtonStatus();
            return true;
        });
        this.get("notUpdateConstractor").on("click", (ev) => {
            void this.lockStructer(ev);
        });
        this.get("selectButton").on("click", () => {
            this.selectField();
        });
        this.get("clearButton").on("click", () => {
            this.clearField();
        });
        this.get("tableFieldList").on("click", "input.fieldSelect", () => {
            this.setSelectButtonStatus();
        });
        this.get("fieldList").on("click", "td.option", (ev) => {
            void this.doOptionDialog(ev);
        });
        this.get("fieldList").on("change", "select.funcFieldClassName", (ev) => {
            this.onChangeFuncFieldClassName(ev);
        });
        this.get("fieldList").on("change", "select.refFieldId", (ev) => {
            this.onChangeRefFieldId(ev);
        });
        this.setSelectButtonStatus();
    }
    /**
     * フィールドのクリアを行います。
     */
    clearField() {
        const tbl = this.getComponent("fieldList");
        tbl.setTableData([]);
    }
    /**
     * 参照フィールドID変更時の処理。
     * @param ev イベント情報。
     */
    onChangeRefFieldId(ev) {
        const rowIndex = $(ev.currentTarget).closest("tr").index();
        this.onChangeRefFieldIdRow(rowIndex);
    }
    /**
     * 参照フィールドID変更時の処理 行インデックス指定版。
     * @param rowIndex 行インデックス。
     */
    onChangeRefFieldIdRow(rowIndex) {
        logger.log("#onChangeRefFieldId rowIndex = " + rowIndex);
        const tbl = this.getComponent("fieldList");
        const rfld = tbl.getRowField(rowIndex, "refFieldId");
        const tfield = rfld.getTableFieldInfo();
        logger.log("field info = ", tfield);
        if (tfield != null) {
            tbl.getRowField(rowIndex, "fieldClassName").setValue(tfield.fieldFullClassName);
            tbl.getRowField(rowIndex, "tableClassName").setValue(tfield.tableClassName);
        }
    }
    /**
     * 出力フィールドリストのタイプ変更時の処理。
     * @param ev イベント情報。
     */
    onChangeFuncFieldClassName(ev) {
        const rowIndex = $(ev.currentTarget).closest("tr").index();
        logger.log("#onChangeFuncFieldClassName rowIndex = " + rowIndex);
        const flist = this.getComponent("fieldList");
        const fld = flist.getRowField(rowIndex, "funcFieldClassName");
        const rfld = flist.getRowField(rowIndex, "refFieldId");
        logger.log("rfld = ", rfld);
        if (fld.isRefFieldSelectable()) {
            rfld.lock(false);
        }
        else {
            rfld.lock(true);
        }
        const ofld = flist.getRowField(rowIndex, "optionText");
        if (fld.isOption()) {
            const msg = MessagesUtil.getMessage("message.clickoption");
            ofld.get().attr("placeholder", msg);
        }
        else {
            ofld.get().attr("placeholder", "");
        }
        rfld.setValue(null);
    }
    /**
     * 日付日時フィールド設定関数。
     * @param rowIndex 行インデックス。
     * @param fclass フィールドクラス。
     */
    async doDateFunctionFieldDialog(rowIndex, fclass) {
        const dlg = currentPage.getComponent("dateFunctionFieldDialog");
        const tbl = this.getComponent("fieldList");
        const fieldId = tbl.getRowField(rowIndex, "fieldId").getValue();
        const refFieldId = tbl.getRowField(rowIndex, "refFieldId").getValue();
        const optionJson = tbl.getRowField(rowIndex, "optionJson").getValue();
        let opt = {};
        if (optionJson != null && optionJson.length > 0) {
            opt = JSON.parse(optionJson);
        }
        const p = {};
        const flist = this.getComponent("tableFieldList");
        p.optlist = flist.getFieldSelectOption(fclass);
        p.fclass = fclass;
        p.formData = {
            fieldId: fieldId,
            refFieldId: refFieldId,
            dateFieldType: opt.dateFieldType,
            addValue: opt.addValue
        };
        const ret = await dlg.doModal(p);
        logger.log("ret = ", ret);
        if (ret != null) {
            tbl.getRowField(rowIndex, "fieldId").setValue(ret.fieldId);
            tbl.getRowField(rowIndex, "refFieldId").setValue(ret.refFieldId);
            tbl.getRowField(rowIndex, "optionJson").setValue(JSON.stringify(ret));
            let otext = ret.dateFieldType;
            if (ret.addValue != null) {
                otext += " + " + ret.addValue;
            }
            tbl.getRowField(rowIndex, "optionText").setValue(otext);
        }
        return ret;
    }
    /**
     * 日付日時フィールド設定関数。
     * @param rowIndex 行インデックス。
     */
    async doSqlFieldDialog(rowIndex) {
        const dlg = currentPage.getComponent("sqlFieldDialog");
        const tbl = this.getComponent("fieldList");
        const p = { width: 660 };
        const fieldId = tbl.getRowField(rowIndex, "fieldId").getValue();
        const optionJson = tbl.getRowField(rowIndex, "optionJson").getValue();
        let opt = {};
        if (optionJson != null && optionJson.length > 0) {
            opt = JSON.parse(optionJson);
        }
        opt.fieldId = fieldId;
        p.formData = opt;
        logger.log("p = ", p);
        const ret = await dlg.doModal(p);
        if (ret != null) {
            tbl.getRowField(rowIndex, "fieldId").setValue(ret.fieldId);
            tbl.getRowField(rowIndex, "optionJson").setValue(JSON.stringify(ret));
            let otext = ret.sqlFieldType;
            if (ret.fieldClassName != null) {
                otext = ret.newFieldClassName + " -> " + otext;
            }
            tbl.getRowField(rowIndex, "optionText").setValue(otext);
        }
        return ret;
    }
    /**
     * 各種OptionDialogの動作。
     * @param ev イベント情報。
     */
    async doOptionDialog(ev) {
        logger.log("#doOptionDialog ev = ", ev);
        const rowIndex = $(ev.currentTarget).closest("tr").index();
        logger.log("rowIndex = " + rowIndex);
        const tbl = this.getComponent("fieldList");
        const fclass = tbl.getRowField(rowIndex, "funcFieldClassName").getValue();
        logger.log("fclass = " + fclass);
        if ("jp.dataforms.fw.field.sqlfunc.ExtractField" == fclass
            || "jp.dataforms.fw.field.sqlfunc.DateAddField" == fclass
            || "jp.dataforms.fw.field.sqlfunc.TimestampAddField" == fclass) {
            const ret = await this.doDateFunctionFieldDialog(rowIndex, fclass);
            this.onChangeRefFieldIdRow(rowIndex);
            logger.log("ret = ", ret);
        }
        else if ("jp.dataforms.fw.field.sqlfunc.SqlField" == fclass) {
            const ret = await this.doSqlFieldDialog(rowIndex);
            this.onChangeRefFieldIdRow(rowIndex);
            logger.log("ret = ", ret);
        }
    }
    /**
     * フィールドの選択処理。
     */
    selectField() {
        const tbl = this.getComponent("tableFieldList");
        const list = tbl.getTableData();
        logger.log("#selectField = ", list);
        const ftbl = this.getComponent("fieldList");
        const slist = ftbl.getTableData();
        for (let i = 0; i < list.length; i++) {
            if (list[i].sel == "1") {
                const m = {};
                m.fieldId = list[i].fieldId;
                m.refFieldId = list[i].tableAlias + "." + list[i].fieldId;
                m.funcFieldClassName = "1";
                m.fieldClassName = list[i].fieldFullClassName;
                m.tableClassName = list[i].tableClassName;
                m.comment = list[i].comment;
                slist.push(m);
            }
        }
        logger.log("#selectField = ", slist);
        ftbl.setTableData(slist);
    }
    /**
     * フィールド選択ボタンの状態の設定。
     */
    setSelectButtonStatus() {
        const cb = this.find("input.fieldSelect:checked");
        logger.log("cb=", cb);
        if (cb.length > 0) {
            this.get("selectButton").prop("disabled", false);
        }
        else {
            this.get("selectButton").prop("disabled", true);
        }
    }
    /**
     * テーブル構造を元に戻す。
     * @param ev イベント情報。
     */
    async lockStructer(ev) {
        const ck = $(ev.currentTarget).prop("checked");
        if (ck) {
            if (await currentPage.confirm(null, MessagesUtil.getMessage("message.confirmfieldreset"))) {
                this.formData.notUpdateConstractor = "1";
                const notGenerateEntity = this.get("notGenerateEntity").prop("checked");
                if (notGenerateEntity) {
                    this.formData.notGenerateEntity = "1";
                }
                else {
                    this.formData.notGenerateEntity = "0";
                }
                await this.setFormData(this.formData);
            }
        }
    }
    /**
     * パッケージ名から機能を設定します。
     * @param sel 機能選択肢のid。
     * @param pkg パッケージ名。
     */
    setFunctionSelect(sel, pkg) {
        const fsel = this.getComponent(sel);
        const v = fsel.getValue();
        if (v == null || v.length == 0) {
            fsel.selectPackage(pkg);
        }
    }
    /**
     * 結合条件を取得する。
     */
    async getJoinCondition() {
        const r = await this.submit("getJoinCondition");
        currentPage.resetErrorStatus();
        if (r.status == JsonResponse.SUCCESS) {
            logger.log("field list=" + JSON.stringify(r.result));
            this.setJoinCondition(r.result);
        }
        return r;
    }
    /**
     * フォームに対してデータを設定します。
     * @param data 設定するデータ。
     */
    async setFormData(data) {
        logger.log("setFormData data=", data);
        try {
            logger.log("this.saveMode=" + this.saveMode);
            if (this.saveMode == "new") {
                this.get("notUpdateConstractor").prop("disabled", true);
            }
            else {
                this.get("notUpdateConstractor").prop("disabled", false);
            }
            super.setFormData(data);
            this.setFunctionSelect("functionSelect", data.packageName);
            const joinTableList = this.getComponent("joinTableList");
            for (let i = 0; i < joinTableList.getRowCount(); i++) {
                const pkg = joinTableList.getRowField(i, "packageName").getValue();
                const id = "joinTableList[" + i + "].functionSelect";
                this.setFunctionSelect(id, pkg);
            }
            this.setFunctionSelect("mainTableFunctionSelect", data.mainTablePackageName);
            if (data.joinTableList != null) {
                logger.log("data=", data);
                await this.getJoinCondition();
            }
            const fieldList = this.getComponent("fieldList");
            for (let i = 0; i < fieldList.getRowCount(); i++) {
                const fld = fieldList.getRowField(i, "funcFieldClassName");
                const rfld = fieldList.getRowField(i, "refFieldId");
                if (fld != null) {
                    logger.log("rfld = ", rfld);
                    if (fld.isRefFieldSelectable()) {
                        rfld.lock(false);
                    }
                    else {
                        rfld.lock(true);
                    }
                }
                else {
                    rfld.lock(true);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * 選択フラグの取得。
     */
    getSelFlag() {
        const ret = {};
        const tableFieldList = this.getComponent("tableFieldList");
        for (let i = 0; i < tableFieldList.getRowCount(); i++) {
            const sel = tableFieldList.getRowField(i, "sel").getValue();
            const fieldId = tableFieldList.getRowField(i, "fieldId").getValue();
            const fieldClassName = tableFieldList.getRowField(i, "fieldClassName").getValue();
            const tableClassName = tableFieldList.getRowField(i, "tableClassName").getValue();
            const key = tableClassName + "," + fieldClassName + "," + fieldId;
            ret[key] = sel;
        }
        return ret;
    }
    /**
     * 選択フラグの再設定。
     */
    setSelFlag(selmap) {
        const tableFieldList = this.getComponent("tableFieldList");
        for (let i = 0; i < tableFieldList.getRowCount(); i++) {
            const fieldId = tableFieldList.getRowField(i, "fieldId").getValue();
            const fieldClassName = tableFieldList.getRowField(i, "fieldClassName").getValue();
            const tableClassName = tableFieldList.getRowField(i, "tableClassName").getValue();
            const key = tableClassName + "," + fieldClassName + "," + fieldId;
            const v = selmap[key];
            if (v != null) {
                tableFieldList.getRowField(i, "sel").setValue(v);
            }
        }
    }
    /**
     * フィールドリストを取得します。
     */
    async getFieldList() {
        try {
            const selmap = this.getSelFlag();
            logger.log("selmap=", selmap);
            const r = await this.submit("getFieldList");
            currentPage.resetErrorStatus();
            if (r.status == JsonResponse.SUCCESS) {
                this.get("selectAll").prop("checked", false);
                logger.log("field list=" + JSON.stringify(r.result));
                const ftbl = this.getComponent("tableFieldList");
                ftbl.setTableData(r.result);
                this.setSelFlag(selmap);
                const cr = await this.submit("getJoinCondition");
                currentPage.resetErrorStatus();
                if (cr.status == JsonResponse.SUCCESS) {
                    logger.log("field list=" + JSON.stringify(cr.result));
                    this.setJoinCondition(cr.result);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * テーブルクラス入力時のフィールドリスト取得。
     * @param f 更新されたフィールド。
     */
    onCalc(f) {
        super.onCalc(f);
        if (f != null) {
            const fid = f.attr("id");
            logger.log("onCalc=" + fid);
            void this.getFieldList();
        }
    }
    /**
     * 指定されたJOINテーブルの結合時要件を表示します。
     * @param table HTMLテーブルのインスタンス。
     * @param list 結合条件リスト。
     */
    setJoinConditionToTable(table, list) {
        if (list != null) {
            const cf = table.getColumnField("joinCondition");
            for (let i = 0; i < list.length; i++) {
                const f = table.getRowField(i, cf);
                const v = f.getValue();
                if (v == null || v.length == 0) {
                    f.setValue(list[i].joinCondition);
                }
            }
        }
    }
    /**
     * 結合条件を表示します。
     * @param data データ。
     */
    setJoinCondition(data) {
        this.setJoinConditionToTable(this.getComponent("joinTableList"), data.joinTableList);
    }
    /**
     * 保存ボタンのイベント処理を行います。
     * <pre>
     * 対応するFormのsaveメソッドを呼び出し、保存処理を行います。
     * ファイルアップロードフィールドもサーバーに送信されます。
     * </pre>
     */
    async save() {
        try {
            if (this.validate()) {
                let ok = true;
                if (this.get("queryStatus").val().length > 0) {
                    // 更新の場合警告を表示。
                    let msg = MessagesUtil.getMessage("message.updatewarn0");
                    if (this.get("queryStatus").val() == "1") {
                        msg = MessagesUtil.getMessage("message.updatewarn1");
                    }
                    ok = await currentPage.confirm(null, msg);
                }
                if (ok) {
                    this.get("saveMode").val(this.saveMode);
                    const result = await this.submit("save");
                    const dataforms = this.parent;
                    dataforms.resetErrorStatus();
                    if (result.status == JsonResponse.SUCCESS) {
                        if (result.result != null && result.result.length > 0) {
                            await currentPage.alert(null, result.result);
                            this.changeStateForAfterUpdate();
                        }
                        else {
                            this.changeStateForAfterUpdate();
                        }
                    }
                    else {
                        dataforms.setErrorInfo(this.getValidationResult(result), this);
                    }
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
