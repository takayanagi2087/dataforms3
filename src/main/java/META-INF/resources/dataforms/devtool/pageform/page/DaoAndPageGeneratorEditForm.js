/**
 * @fileOverview {@link DaoAndPageGeneratorEditForm}クラスを記述したファイルです。
 */
'use strict';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { EditForm } from '../../../controller/EditForm.js';
import { ValidationError } from '../../../validator/ValidationError.js';
/**
 * @class DaoAndPageGeneratorEditForm
 *
 * @extends EditForm
 */
export class DaoAndPageGeneratorEditForm extends EditForm {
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
        this.get("allErrorButton").on("click", () => {
            this.find("[id$='OverwriteMode']").each((_, el) => {
                $(el).val("error");
            });
        });
        this.get("allSkipButton").on("click", () => {
            this.find("[id$='OverwriteMode']").each((_, el) => {
                $(el).val("skip");
            });
        });
        this.get("allForceOverwriteButton").on("click", () => {
            this.find("[id$='OverwriteMode']").each((_, el) => {
                $(el).val("force");
            });
        });
        this.get("errorSkipButton").on("click", () => {
            this.find(".errorField").each((_, el) => {
                const id = $(el).attr(this.getIdAttribute());
                if (id.indexOf("ClassName") > 0) {
                    const owmId = id.replace("ClassName", "ClassOverwriteMode");
                    this.setFieldValue(owmId, "skip");
                }
            });
        });
        this.get("errorForceButton").on("click", () => {
            this.find(".errorField").each((_, el) => {
                const id = $(el).attr(this.getIdAttribute());
                if (id.indexOf("ClassName") > 0) {
                    const owmId = id.replace("ClassName", "ClassOverwriteMode");
                    this.setFieldValue(owmId, "force");
                }
            });
        });
        this.get("pagePattern").on("change", (ev) => {
            this.onChangePageType(ev);
        });
        this.get("pageClassName").on("change", (ev) => {
            this.onUpdateClassName($(ev.currentTarget));
        });
        this.get("listQueryButton").on("click", () => {
            this.onListQueryButton();
        });
        this.get("editQueryButton").on("click", () => {
            this.onEditQueryButton();
        });
        this.onChangePageType(null);
    }
    /**
     * ページ動作の変更時の処理。
     */
    onChangePagePattern() {
    }
    /**
     * Form名称を更新します。
     * @param pc ページクラス名フィールド。
     */
    onUpdateClassName(pc) {
        const pcname = pc.val();
        const n = pcname.replace(/Page$/, "");
        if (!this.get("daoClassName").prop("disabled")) {
            this.setFieldValue("daoClassName", n + "Dao");
        }
        if (!this.get("formClassName").prop("disabled")) {
            this.setFieldValue("formClassName", n + "Form");
        }
        if (!this.get("queryFormClassName").prop("disabled")) {
            this.setFieldValue("queryFormClassName", n + "QueryForm");
        }
        if (!this.get("queryResultFormClassName").prop("disabled")) {
            this.setFieldValue("queryResultFormClassName", n + "QueryResultForm");
        }
        if (!this.get("editFormClassName").prop("disabled")) {
            this.setFieldValue("editFormClassName", n + "EditForm");
        }
    }
    /**
     *ページタイプの変更処理。
     * @param ev イベント情報。
     */
    onChangePageType(ev) {
        logger.log("ev=", ev);
        const pagePattern = this.get("pagePattern").val();
        if (pagePattern != null && pagePattern.length > 0) {
            // ページの説明
            const v = this.get("pagePattern").val();
            logger.log("pagePatten=" + v);
            if (v != null && v.length > 0) {
                this.find("div.pageDesc").hide();
                const did = "desc" + v.substring(2);
                logger.log("did=" + did);
                this.get(did).show();
            }
            const queryFormSelect = pagePattern.charAt(2);
            const listFormSelect = pagePattern.charAt(3);
            const editFormSelect = pagePattern.charAt(4);
            if (queryFormSelect == "0" && listFormSelect == "0" && editFormSelect == "0") {
                this.get("formClassName").prop("disabled", false);
                this.get("formClassOverwriteMode").prop("disabled", false);
                this.find(".queryForm").prop("disabled", true);
                this.find(".listForm").prop("disabled", true);
                this.find(".editForm").prop("disabled", true);
                this.get("daoPackageName").prop("disabled", true);
                this.get("daoClassName").prop("disabled", true);
                this.get("daoClassOverwriteMode").prop("disabled", true);
                this.find(".multiRecoedQueryList").hide();
                this.get("queryFormClassName").val("");
                this.get("queryResultFormClassName").val("");
                this.get("editFormClassName").val("");
            }
            else {
                const pcname = this.get("pageClassName").val();
                const n = pcname.replace(/Page$/, "");
                this.get("formClassName").prop("disabled", true);
                this.get("formClassOverwriteMode").prop("disabled", true);
                this.find(".listQueryCondition").hide();
                this.find(".editQueryCondition").hide();
                this.find(".noNextForm").hide();
                this.get("daoPackageName").prop("disabled", false);
                this.get("daoClassName").prop("disabled", false);
                this.get("daoClassOverwriteMode").prop("disabled", false);
                if ("1" == queryFormSelect) {
                    this.find(".queryForm").prop("disabled", false);
                    if ("1" == listFormSelect) {
                        this.find(".listQueryCondition").show();
                    }
                    else if ("1" == editFormSelect || "2" == editFormSelect) {
                        this.find(".editQueryCondition").show();
                    }
                    else {
                        this.find(".noNextForm").show();
                    }
                    this.get("queryFormClassName").val(n + "QueryForm");
                    this.find(".queryForm").prop("disabled", false);
                }
                else {
                    this.find(".queryForm").prop("disabled", true);
                    this.get("queryFormClassName").val("");
                }
                if (listFormSelect == "0") {
                    this.find(".queryResultFormDesc").hide();
                    this.find(".listForm").prop("disabled", true);
                    this.get("queryResultFormClassName").val("");
                }
                else {
                    this.find(".queryResultFormDesc").show();
                    this.find(".listForm").prop("disabled", false);
                    this.get("queryResultFormClassName").val(n + "QeuryResultForm");
                }
                if (editFormSelect == "0") {
                    this.find(".editFormDesc").hide();
                    this.find(".editQueryCondition1").hide();
                    this.find(".editForm").prop("disabled", true);
                    this.get("editFormClassName").val("");
                }
                else {
                    this.find(".editFormDesc").show();
                    if (listFormSelect == "1") {
                        this.find(".editQueryCondition1").show();
                    }
                    this.find(".editForm").prop("disabled", false);
                    this.get("editFormClassName").val(n + "EditForm");
                }
                if (editFormSelect == "1") {
                    this.find(".multiRecoedQueryList").show();
                }
                else {
                    this.find(".multiRecoedQueryList").hide();
                }
            }
        }
    }
    /**
     * フォームのパッケージを設定する。
     * @param jq イベントが発生した要素。
     */
    setPackageName(jq) {
        logger.log("setPackageName=", jq);
        const packageName = this.get("packageName").val();
        logger.log("packageName=" + packageName);
        this.find(".packageName").each((_, el) => {
            $(el).text(packageName);
        });
        const func = this.get("functionSelect").val();
        this.find(".funcName").each((_, el) => {
            $(el).text(func);
        });
    }
    /**
     * 一覧問合せフィールド設定。
     */
    onListQueryButton() {
        const json = this.get("listQueryConfig").val();
        const conf = JSON.parse(json);
        logger.log("conf=" + json);
        const page = this.parent;
        const fieldListDialog = page.getComponent("fieldListDialog");
        logger.log("fieldListDialog=", fieldListDialog);
        const pkg = this.get("listQueryPackageName").val();
        const cls = this.get("listQueryClassName").val();
        if (pkg.length > 0 && cls.length > 0) {
            fieldListDialog.showModal({
                title: MessagesUtil.getMessage("daoandpagegenerator.listfielddialog"),
                width: 1024,
                targetClass: pkg + "." + cls,
                listQuery: true,
                conf: conf,
                setFunc: (setJson) => {
                    const confField = this.getComponent("listQueryConfig");
                    confField.setValue(setJson);
                }
            });
        }
    }
    /**
     * 編集問合せフィールド設定。
     */
    onEditQueryButton() {
        const json = this.get("editQueryConfig").val();
        const conf = JSON.parse(json);
        const page = this.parent;
        const fieldListDialog = page.getComponent("fieldListDialog");
        logger.log("fieldListDialog=", fieldListDialog);
        const pkg = this.get("editQueryPackageName").val();
        const cls = this.get("editQueryClassName").val();
        logger.log("pkg=" + pkg + ", cls=" + cls);
        if (pkg.length > 0 && cls.length > 0) {
            fieldListDialog.showModal({
                title: MessagesUtil.getMessage("daoandpagegenerator.editfielddialog"),
                width: 1024,
                targetClass: pkg + "." + cls,
                listQuery: false,
                conf: conf,
                setFunc: (setJson) => {
                    const confField = this.getComponent("editQueryConfig");
                    confField.setValue(setJson);
                }
            });
        }
    }
    /**
     * フィールドのデフォルト設定を取得する。
     * @param cls クラス名。
     * @param cfgid 設定情報フィールドID。
     */
    async getFieldInfo(cls, cfgid) {
        const m = this.getWebMethod("getFieldConfig");
        const r = await m.execute("c=" + cls);
        if (r.status == JsonResponse.SUCCESS) {
            this.get(cfgid).val(JSON.stringify(r.result));
        }
    }
    /**
     * 複数レコード問合せテーブルのフィールド情報取得処理。
     * @param cls クラス名。
     * @param mtbl 複数レコード問合せテーブル。
     * @param idx 行インデックス。
     * @param cfgid 設定情報フィールドID。
     */
    async getFieldInfo2(cls, mtbl, idx, cfgid) {
        const m = this.getWebMethod("getFieldConfig");
        const r = await m.execute("c=" + cls);
        if (r.status == JsonResponse.SUCCESS) {
            mtbl.getRowField(idx, cfgid).setValue(JSON.stringify(r.result));
        }
    }
    /**
     * フィールドのデフォルト設定を取得する。
     * @param id フィールドID。
     */
    getFieldConfig(id) {
        if ("listQueryClassName" == id) {
            const pkg = this.get("listQueryPackageName").val();
            const cls = this.get("listQueryClassName").val();
            void this.getFieldInfo(pkg + "." + cls, "listQueryConfig");
        }
        else if ("editQueryClassName" == id) {
            const pkg = this.get("editQueryPackageName").val();
            const cls = this.get("editQueryClassName").val();
            void this.getFieldInfo(pkg + "." + cls, "editQueryConfig");
        }
        else {
            // テーブルの場合
            const mtbl = this.getComponent("multiRecordQueryList");
            const idx = mtbl.getRowIndex(id);
            const pkg = mtbl.getRowField(idx, "packageName").getValue();
            const cls = mtbl.getRowField(idx, "queryClassName").getValue();
            void this.getFieldInfo2(pkg + "." + cls, mtbl, idx, "queryConfig");
        }
    }
    /**
     * 各フィールドにデータを設定します。
     * <pre>
     * 新規モードの場合、削除ボタンを隠します。
     * </pre>
     * @param data フォームデータ.
     *
     */
    setFormData(data) {
        super.setFormData(data);
        const functionSelect = this.get("functionSelect").val();
        const packageName = this.get("packageName").val();
        this.find(".funcName").each((_, el) => {
            $(el).text(functionSelect);
        });
        this.find(".packageName").each((_, el) => {
            $(el).text(packageName);
        });
        const listQueryPackageName = this.get("listQueryPackageName").val();
        if (listQueryPackageName.length > 0) {
            const sel = this.getComponent("listQueryFunctionSelect");
            logger.log("listPackageName=" + listQueryPackageName, sel);
            sel.selectPackage(listQueryPackageName);
        }
        const editQueryPackageName = this.get("editQueryPackageName").val();
        if (editQueryPackageName.length > 0) {
            const sel = this.getComponent("editQueryFunctionSelect");
            logger.log("editQueryPackageName=" + editQueryPackageName, sel);
            sel.selectPackage(editQueryPackageName);
        }
        this.onChangePageType(null);
        const multiRecordQueryList = this.getComponent("multiRecordQueryList");
        for (let i = 0; i < multiRecordQueryList.getRowCount(); i++) {
            const sel = multiRecordQueryList.getRowField(i, "functionSelect");
            const pkg = multiRecordQueryList.getRowField(i, "packageName").getValue();
            sel.selectPackage(pkg);
        }
        if (multiRecordQueryList.getRowCount() > 0) {
            this.find("[id$='\\.fieldButton']").on("click", (ev) => {
                this.onFieldButton(ev);
            });
        }
        this.onChangePagePattern();
    }
    /**
     * フィールド設定ボタンの処理。
     */
    onFieldButton(ev) {
        logger.log("ev=", ev);
        const multiRecordQueryList = this.getComponent("multiRecordQueryList");
        const pkg = multiRecordQueryList.getSameRowField($(ev.currentTarget), "packageName").val();
        const cls = multiRecordQueryList.getSameRowField($(ev.currentTarget), "queryClassName").val();
        const confField = multiRecordQueryList.getSameRowField($(ev.currentTarget), "queryConfig");
        const json = confField.val();
        const conf = JSON.parse(json);
        logger.log("conf=", conf);
        const page = this.parent;
        const fieldListDialog = page.getComponent("fieldListDialog");
        logger.log("fieldListDialog=", fieldListDialog);
        logger.log("pkg=" + pkg + ", cls=" + cls);
        if (pkg.length > 0 && cls.length > 0) {
            fieldListDialog.showModal({
                title: MessagesUtil.getMessage("daoandpagegenerator.editfielddialog"),
                width: 1024,
                targetClass: pkg + "." + cls,
                listQuery: false,
                conf: conf,
                setFunc: (setJson) => {
                    logger.log("*** json=" + setJson);
                    logger.log("confField=", confField);
                    confField.val(setJson);
                }
            });
        }
    }
    /**
     * フォームのバリデーション。
     * <pre>
     * フォーム内のフィールド関連チェックを実装します。
     * </pre>
     */
    validateForm() {
        const list = super.validateForm();
        if (list.length == 0) {
            const json = this.get("editQueryConfig").val();
            if (json.length > 0) {
                const flist = JSON.parse(json);
                logger.log("editFieldList=", flist);
            }
            let qfc = this.get("queryFormClassName").val();
            if (this.get("queryFormClassName").prop("disabled")) {
                qfc = "";
            }
            let qrfc = this.get("queryResultFormClassName").val();
            if (this.get("queryResultFormClassName").prop("disabled")) {
                qrfc = "";
            }
            if (qfc.length > 0 || qrfc.length > 0) {
                const lqc = this.get("listQueryClassName").val();
                if (lqc.length == 0) {
                    const fn = this.find("label[for='listQueryClassName']").text();
                    list.push(new ValidationError("listQueryClassName", MessagesUtil.getMessage("error.required", fn)));
                }
            }
            let efc = this.get("editFormClassName").val();
            if (this.get("editFormClassName").prop("disabled")) {
                efc = "";
            }
            if (efc.length > 0) {
                const eqc = this.get("editQueryClassName").val();
                if (eqc.length == 0) {
                    const fn = this.find("label[for='editQueryClassName']").text();
                    list.push(new ValidationError("editQueryClassName", MessagesUtil.getMessage("error.required", fn)));
                }
            }
        }
        return list;
    }
}
