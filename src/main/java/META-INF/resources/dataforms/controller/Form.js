/**
 * @fileOverview  * {@link Form}クラスを記述したファイルです。
 */
'use strict';
import { ValidationError } from '../validator/ValidationError.js';
import { WebComponent } from './WebComponent.js';
/**
 * @class Form
 *
 * フォームクラス。
 * <pre>
 * HTMLのformタグに対応するクラスです。
 * </pre>
 * @extends WebComponent
 * @prop {Object} formData setFormDataメソッドで設定されたフォームデータ。
 * @prop {Boolian} clientValidation クライアントでバリデーションを行うかどうかを示すフラグ。
 * @prop {Array} fields サーバから送信された情報を元に作成されたフィールドjsクラスのインスタンスを記録した配列。
 * @prop {Array} htmlTables サーバから送信された情報を元に作成されたHTMLテーブルjsクラスのインスタンスを記録した配列。
 */
export class Form extends WebComponent {
    clientValidation;
    fields;
    htmlTables;
    contextMenus;
    formData;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.clientValidation = true;
        this.fields = [];
        this.htmlTables = [];
        this.contextMenus = [];
        this.formData = {};
    }
    /**
     * 各フィールドの初期化を行います。
     * @param fieldList フィールドリスト。
     */
    initField(fieldList) {
        for (let i = 0; i < fieldList.length; i++) {
            const f = fieldList[i];
            const field = this.newInstance(f);
            field.init();
            this.fields[i] = field;
        }
    }
    /**
     * HTMLテーブルの初期化を行います。
     * @param htmlTableList HTMLテーブルリスト.
     */
    initHtmlTable(htmlTableList) {
        for (let i = 0; i < htmlTableList.length; i++) {
            const t = htmlTableList[i];
            const tbl = this.newInstance(t);
            tbl.init();
            this.htmlTables[i] = tbl;
        }
    }
    /**
     * コンテキストメニューの初期化を行います。
     * @param contextMenuList コンテキストメニューリスト.
     */
    initContextMenu(contextMenuList) {
        for (let i = 0; i < contextMenuList.length; i++) {
            const m = contextMenuList[i];
            const menu = this.newInstance(m);
            void menu.init();
            this.contextMenus[i] = menu;
        }
    }
    /**
     * 必須マークを設定します。
     * 入力フィールドにRequiredValidatorが設定されていた場合、対応するラベルに対して、必須マークを付加します。
     */
    setRequiredMark() {
        for (let i = 0; i < this.fields.length; i++) {
            const f = this.fields[i];
            //			let o = this.find('#' + this.selectorEscape(f.id));
            if (f !== undefined) {
                const o = f.get();
                if (o != null) {
                    if (o.length > 0) {
                        if (f.isRequired()) {
                            const e = f.getLabelElement();
                            e?.addClass('requiredFieldLabel');
                        }
                    }
                }
            }
        }
        for (const table of this.htmlTables) {
            table.setRequiredMark();
        }
    }
    /**
     * フォームデータを設定します。
     * @param formData フォームデータ。
     */
    setFormData(formData) {
        this.formData = formData;
        for (let i = 0; i < this.htmlTables.length; i++) {
            const tbl = this.htmlTables[i];
            if (tbl != undefined) {
                tbl.clear();
                tbl.setFormData(formData);
            }
        }
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            if (field !== undefined) {
                field.setValue(formData[field.id]);
            }
        }
        this.onCalc(null);
    }
    /**
     * フォームデータを設定します。
     * @return フォームデータ。
     */
    getFormData() {
        const ret = {};
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            if (field !== undefined) {
                ret[field.id] = field.getValue();
            }
        }
        for (let i = 0; i < this.htmlTables.length; i++) {
            const tbl = this.htmlTables[i];
            if (tbl !== undefined) {
                ret[tbl.id] = tbl.getTableData();
            }
        }
        return ret;
    }
    /**
     * フォームのフィールドに対して、値を設定します。
     * @param fid フィールドID。
     * @param value 値。
     */
    setFieldValue(fid, value) {
        if (this.isHtmlTableElementId(fid)) {
            const tblid = this.getHtmlTableId(fid);
            if (tblid != null) {
                const colid = this.getHtmlTableColumnId(fid);
                const table = this.getComponent(tblid);
                if (table != null && colid != null) {
                    const field = table.getComponent(colid);
                    if (field != null) {
                        const FieldConstructor = field.constructor;
                        const f = new FieldConstructor();
                        Object.assign(f, field);
                        f.id = fid;
                        f.setValue(value);
                    }
                }
            }
        }
        else {
            const field = this.getComponent(fid);
            if (field != null) {
                field.setValue(value);
            }
        }
    }
    /**
     * フィールドの値を取得します。
     * @param fid フィールドID。
     */
    getFieldValue(fid) {
        let ret = null;
        if (this.isHtmlTableElementId(fid)) {
            const tblid = this.getHtmlTableId(fid);
            if (tblid != null) {
                const colid = this.getHtmlTableColumnId(fid);
                const table = this.getComponent(tblid);
                if (table != null && colid != null) {
                    const field = table.getComponent(colid);
                    if (field != null) {
                        const FieldConstructor = field.constructor;
                        const f = new FieldConstructor();
                        Object.assign(f, field);
                        f.id = fid;
                        ret = f.getValue();
                    }
                }
            }
        }
        else {
            const field = this.getComponent(fid);
            if (field != null) {
                ret = field.getValue();
            }
        }
        return ret;
    }
    /**
     * フォームを初期化します。
     */
    init() {
        super.init();
        this.initField(this.fieldList);
        this.initHtmlTable(this.htmlTableList);
        this.initContextMenu(this.contextMenuList);
    }
    /**
     * Formから派生したクラスかどうかを判定します。
     * @return Formから派生したクラスの場合true。
     */
    isForm() {
        return true;
    }
    /**
     * フォーム中のHTMLを動的に編集します。
     * このメソットはsuper.attach()の直前に呼ばれるため、
     * このメソッドをオーバーライドして、HTMLを動的に変更する
     * 処理を記述することができます。
     * Formクラスのこのメソッドは何も行いません。
     */
    remodelHtml() {
    }
    /**
     * HTMLエレメントへの対応付けを行います。
     * 以下のボタンが存在した場合、イベント処理を登録します。
     * #newButton ... 「新規登録」ボタンの処理.
     */
    attach() {
        if (this.htmlPath != null) {
            const fhtml = $('<div>' + this.additionalHtmlText + '</div>').find('form').html() ?? '';
            let obj = this.get();
            if (obj != null) {
                if (obj.length !== 0) {
                    obj.html(fhtml);
                }
                else {
                    obj = $(this.convertSelector('#' + this.selectorEscape(this.id)));
                    obj.html(fhtml);
                    this.parentDivId = obj
                        .parents('div[' + this.getIdAttribute() + ']:first')
                        .attr(this.getIdAttribute());
                }
                logger.log('cssList=', this.cssList);
                if (this.cssList != null) {
                    for (let i = 0; i < this.cssList.length; i++) {
                        const css = this.cssList[i];
                        if (css != undefined) {
                            $('head').append(css);
                        }
                    }
                }
            }
        }
        else {
            const obj = $(this.convertSelector('#' + this.selectorEscape(this.id)));
            this.parentDivId = obj
                .parents('div[' + this.getIdAttribute() + ']:first')
                .attr(this.getIdAttribute());
        }
        this.remodelHtml();
        super.attach();
        this.get().addClass(this.id);
        this.get('newButton').prop('disabled', false);
        this.get('newButton').on('click', () => {
            this.newData();
            return false;
        });
        this.setRequiredMark();
        this.setFormData(this.formData);
        this.onCalc(null);
    }
    /**
     * フォームのリセットを行います。
     */
    reset() {
        this.setFormData(this.formData);
        const dataforms = this.parent;
        if (dataforms != null) {
            dataforms.resetErrorStatus();
        }
    }
    /**
     * フォームのサブミットを行います。
     *
     * @param method 送信先のメソッド.
     * @return funcが指定されなかった場合、Promiseを返す。
     */
    async submit(method) {
        const form = this;
        const f = this.get();
        if (f != null) {
            const m = this.getWebMethod(method);
            const data = await m.submit(f);
            if (data instanceof Blob) {
                // blobが来た場合。
                form.downloadBlob(m, data);
                return null;
            }
            else {
                return data;
            }
        }
        else {
            return null;
        }
    }
    /**
     * ファイルフィールド以外をsubmitします。
     * <pre>
     * 時間のかかるファイルPOSTを回避する目的で使用します。
     * サーバメソッドではファイルの処理はできません。
     * フォームのserialize()で得られたパラメータをfetchに渡して、
     * 指定されたサーバメソッドを呼び出しその結果を取得します。
     * </pre>
     * @param method メソッド名。
     * @param func 応答処理 function(data)。
     * @return funcが指定されなかった場合、Promiseを返す。
     */
    async submitWithoutFile(method) {
        const form = this;
        const m = this.getWebMethod(method);
        const f = form.get();
        if (f != null) {
            const data = await m.submitWithoutFile(f);
            if (data instanceof Blob) {
                // blobが来た場合。
                form.downloadBlob(m, data);
                return null;
            }
            else {
                return data;
            }
        }
        else {
            return null;
        }
    }
    /**
     * ファイルフィールドも含めてsubmitします。
     *
     * @param method メソッド。
     * @return funcが指定されなかった場合、Promiseを返す。
     */
    async submitWithFile(method) {
        const form = this;
        const m = this.getWebMethod(method);
        const f = form.get();
        if (f != null) {
            const data = await m.submitWithFile(f);
            if (data instanceof Blob) {
                // blobが来た場合。
                form.downloadBlob(m, data);
                return null;
            }
            else {
                return data;
            }
        }
        else {
            return null;
        }
    }
    /**
     * blobをダウンロードします。
     * @param m WebMethodのオブジェクト。
     * @param data ダウンロードデータ。
     */
    downloadBlob(m, data) {
        // blobが来た場合。
        const contentDisposition = m.headers.get('Content-Disposition');
        let filename = 'download';
        if (contentDisposition != null && contentDisposition.length > 0) {
            filename = decodeURIComponent(contentDisposition.replace('attachment; filename=', ''));
        }
        logger.log('download blob=' + contentDisposition);
        const legacyNavigator = window.navigator;
        if (legacyNavigator.msSaveBlob) {
            // IE,EDGE対応
            legacyNavigator.msSaveBlob(data, filename);
        }
        else {
            const url = (window.URL || window.webkitURL).createObjectURL(data);
            // ダウンロード.
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }
    }
    /**
     * 各フィールドの検証を行います。
     * @returns 検証結果リスト。
     */
    validateFields() {
        const result = [];
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            if (field !== undefined) {
                const e = field.validate();
                if (e != null) {
                    result.push(e);
                }
            }
        }
        for (const table of this.htmlTables) {
            const r = table.validate();
            for (let n = 0; n < r.length; n++) {
                const err = r[n];
                if (err !== undefined) {
                    result.push(err);
                }
            }
        }
        return result;
    }
    /**
     * フォーム単位のバリデーションを行います。
     * <pre>
     * フォーム単位のバリデーションが必要な場合、実装してください。
     * </pre>
     * @returns バリデーションの結果。
     */
    validateForm() {
        const ret = [];
        return ret;
    }
    /**
     * フォームの検証を行います。
     * クライアントバリデーションが有効に設定されている場合、このメソッドで各フィールドのバリデーションを行います。
     * 項目関連チェックなどの独自のバリデーションを実装する場合、このメソッドをオーバーライドします。
     */
    validate() {
        if (!this.clientValidation) {
            return true;
        }
        let result = this.validateFields();
        if (result.length === 0) {
            result = this.validateForm();
        }
        if (result.length) {
            const dataforms = this.parent;
            if (dataforms != null) {
                dataforms.setErrorInfo(result, this);
            }
            return false;
        }
        else {
            return true;
        }
    }
    /**
     * サーバのバリデーション情報を取得します。
     * サーバから受信したバリデーション結果をメッセージの配列に変換します。
     * サーバから返されるバリデーション情報はフィールドIDとフィールド名が{0}となったメッセージです。
     * フィールドIDから対応するフィールドのラベルを検索し、{0}に置き換えたメッセージを作成します。
     * @param result サーバのバリデーション結果。
     * @returns バリデーション結果。
     */
    getValidationResult(result) {
        const errors = [];
        for (let i = 0; i < result.result.length; i++) {
            const e = result.result[i];
            if (e != undefined) {
                const comp = this.getComponent(e.fieldId);
                const label = comp?.label ?? e.fieldId;
                const msg = e.message.replace('{0}', label);
                errors.push(new ValidationError(e.fieldId, msg));
            }
        }
        return errors;
    }
    /**
     * 各フィールドのロック/ロック解除を行います。
     * @param lk ロックする場合true.
     */
    lockFields(lk) {
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            if (field !== undefined) {
                field.lock(lk);
            }
        }
        for (let i = 0; i < this.htmlTables.length; i++) {
            const table = this.htmlTables[i];
            if (table !== undefined) {
                table.lockFields(lk);
            }
        }
    }
    /**
     * 「新規登録」ボタンの応答処理です。
     */
    newData() {
        const dataforms = this.parent;
        dataforms.toEditMode();
        const editForm = dataforms.getComponent('editForm');
        editForm.newData();
    }
    /**
     * 計算イベント処理を行います。
     * <pre>
     * 計算イベントフィールドが更新された場合、このメソッドが呼び出されます。
     * データ入力時の自動計算が必要な場合このメソッドをオーバーライドしてください。
     * </pre>
     * @param element イベントが発生した要素。初期表示の時等特定フィールドが要因でない場合はnullが設定されます。
     *
     */
    onCalc(element) {
        void element;
    }
    /**
     * フォーム中のデータをクリアします。
     */
    clearData() {
        const data = {};
        for (let i = 0; i < this.htmlTables.length; i++) {
            const tbl = this.htmlTables[i];
            if (tbl !== undefined) {
                data[tbl.id] = [];
            }
        }
        this.setFormData(data);
    }
    /**
     * 指定したフォームにHIDDEN項目を追加します。
     * @param field フィールドID。
     * @param val 値。
     */
    setHiddenField(field, val) {
        let hid = this.find('#' + field);
        if (hid.length === 0) {
            this.get().append("<input type='hidden' " +
                this.getIdAttribute() + "='" + field +
                "' name='" + field +
                "' value='" + String(val) + "'>");
            hid = this.find('#' + field);
        }
        hid.val(val);
    }
    /**
     * フォームが隠れた場合の処理を行います。
     */
    onHide() {
        logger.log('onHide form=' + this.id);
        this.find('video').each((_, v) => {
            v.pause();
        });
        this.find('audio').each((_, a) => {
            a.pause();
        });
    }
}
