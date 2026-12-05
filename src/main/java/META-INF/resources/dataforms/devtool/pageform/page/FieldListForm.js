/**
 * @fileOverview {@link FieldListForm}クラスを記述したファイルです。
 */
'use strict';
import { Form } from '../../../controller/Form.js';
/**
 * @class FieldListForm
 *
 * @extends Form
 */
export class FieldListForm extends Form {
    listQuery;
    setFunc = null;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.listQuery = true;
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        this.get("okButton").on("click", () => {
            this.onOk();
        });
        this.get("cancelButton").on("click", () => {
            this.onCancel();
        });
    }
    onCalc(jq) {
        logger.log("onCalc");
    }
    /**
     * 指定したクラスからフィールドリストを取得します。
     * @param p テーブルまたは問合せクラス。
     */
    async getFieldList(p) {
        logger.log("class=", p);
        this.listQuery = p.listQuery;
        this.setFunc = p.setFunc;
        const fieldList = this.getComponent("fieldList");
        fieldList.setTableData(p.conf);
        if (p.listQuery) {
            this.find(".listQuery").show();
            this.find(".editQuery").hide();
        }
        else {
            this.find(".listQuery").hide();
            this.find(".editQuery").show();
        }
        this.onCalc(null);
    }
    /**
     * OKボタンの処理。
     */
    onOk() {
        const fieldList = this.getComponent("fieldList");
        const list = fieldList.getTableData();
        const json = JSON.stringify(list);
        logger.log("setFunc=", this.setFunc);
        if (this.setFunc != null) {
            this.setFunc(json);
        }
        const dialog = this.parent;
        dialog.close();
    }
    /**
     * Cancelボタンの処理。
     */
    onCancel() {
        const dialog = this.parent;
        dialog.close();
    }
}
