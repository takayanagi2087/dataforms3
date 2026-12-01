/**
 * @fileOverview {@link Field}クラスを記述したファイルです。
 */
'use strict';
import { ValidationError } from '../../validator/ValidationError.js';
import { RequiredValidator } from '../../validator/RequiredValidator.js';
import { WebComponent } from '../../controller/WebComponent.js';
import { JsonResponse } from '../../response/JsonResponse.js';
import { Form } from '../../controller/Form.js';
import { HtmlTable } from '../../htmltable/HtmlTable.js';
/**
 * @class Field
 * フィールドクラス。
 * <pre>
 * 各種フィールドの基底クラスです。
 * </pre>
 * @extends WebComponent
 */
export class Field extends WebComponent {
    // IME入力フラグ
    #isComposing = false;
    currentSortOrder;
    sortOrder;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.currentSortOrder = null;
        this.sortOrder = null;
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * 関連データ取得がtrueの場合、blurイベントに関連データ取得処理を登録します。
     * Autocompleteが有効な場合、Autocompleteの設定を行います。
     * 計算イベント発生フィールドの場合、changeイベントで計算処理を呼び出すように設定します。
     */
    attach() {
        super.attach();
        this.get().on('compositionstart', () => {
            this.#isComposing = true;
        });
        this.get().on('compositionend', () => {
            this.#isComposing = false;
        });
        if (this.label == null) {
            this.label = this.getLabel();
        }
        // nameが指定されていない場合nameにidを設定.
        const comp = this.parent.get(this.id);
        if (comp.attr('name') == null) {
            comp.attr('name', comp.attr(this.getIdAttribute()));
        }
        this.backupStyle();
        if (this.relationDataAcquisition) {
            if (this.relationDataEvent === 'BLUR') {
                comp.on('blur', (ev) => {
                    this.adjustIdIndex($(ev.currentTarget));
                    void this.getRelationData();
                });
            }
            else {
                comp.on('change', (ev) => {
                    this.adjustIdIndex($(ev.currentTarget));
                    void this.getRelationData();
                });
            }
        }
        this.get().prop('fieldObject', this);
        if (this.autocomplete) {
            this.setAutocomplete();
        }
        if (this.calcEventField) {
            comp.on('change', (ev) => {
                this.callOnCalc($(ev.currentTarget));
            });
        }
        if (this.readonly) {
            this.lock(true);
        }
    }
    /**
     * テーブルに配置されたフィールドidのインデックスを調整します。
     * @param jq 調整するフィールドのjQueryオブジェクト。
     */
    adjustIdIndex(jq) {
        this.id = jq.attr(this.getIdAttribute()) ?? this.id;
        this.realId = jq.attr('id') ?? this.realId;
    }
    /**
     * 親フォームのonCalcメソットを呼び出します。
     * @param f フィールド。
     */
    callOnCalc(f) {
        const form = this.getParentForm();
        form.onCalc(f);
    }
    /**
     * バリデータの初期化を行います。
     * @param vlist バリデータリスト.
     */
    initValidator(vlist) {
        this.validators = [];
        for (let i = 0; i < vlist.length; i++) {
            const v = vlist[i];
            const validator = this.newInstance(v);
            validator.init();
            this.validators[i] = validator;
        }
    }
    /**
     * Autocomplete等の際にサーバに送信するパラメータを取得します。
     * @returns サーバに送信するQueryString形式のパラメータ。
     */
    getAjaxParameter() {
        if (this.ajaxParameter === 'FORM') {
            return this.getParentForm().get().serialize() + '&currentFieldId=' + this.id;
        }
        else {
            return this.id + '=' + this.get().val() + '&currentFieldId=' + this.id;
        }
    }
    /**
     * フィールドのラベルエレメントを取得します。
     * @returns フィールドに対応したラベルを取得します。
     */
    getLabelElement() {
        let label = null;
        const tag = this.parent.find("label[for='" + this.id + "']");
        if (tag.length > 0) {
            // ラベルのIDが指定されていた場合の処理.
            label = tag;
        }
        else {
            // フィールドに対応したラベルを探す処理.
            let l = this.parent.get(this.id).prev('label:last');
            if (l.length > 0) {
                label = l;
            }
            else {
                l = this.parent.get(this.id).parent(':last').prev().find('label:first');
                if (l.length > 0) {
                    label = l;
                }
                else {
                    l = this.parent.get(this.id).parent(':last').prev();
                    label = l;
                    if (label.text().length === 0) {
                        l = this.parent.get(this.id).parents('td:last').prev();
                        label = l;
                    }
                }
            }
            if (label == null || label.length === 0) {
                let l = this.parent.get(this.id + '[0]').parent(':last').prev('label:last');
                if (l.length > 0) {
                    label = l;
                }
                else {
                    l = this.parent.get(this.id + '[0]').parent(':last').parent(':last').prev().find('label:first');
                    if (l.length > 0) {
                        label = l;
                    }
                    else {
                        l = this.parent.get(this.id + '[0]').parent(':last').parent(':last').prev();
                        label = l;
                    }
                }
            }
        }
        return label;
    }
    /**
     * フィールドのラベル文字列を取得する。
     * @return フィールドに対応したラベル文字列。
     */
    getLabel() {
        let labelstr = this.id;
        const label = this.getLabelElement();
        if (label != null) {
            labelstr = label.html() ?? labelstr;
        }
        return labelstr;
    }
    /**
     * 初期化処理を行います。
     */
    init() {
        super.init();
        this.initValidator(this.validatorList);
    }
    /**
     * 属性のバックアップをとります。
     */
    backupStyle() {
        const comp = this.get();
        comp.prop('readonly-bak', comp.prop('readonly'));
    }
    /**
     * 関連データの更新後に呼び出されるメソッドです。
     */
    onUpdateRelationField(data) {
        logger.log('onUpdateRelationField=', data);
    }
    /**
     * 関連データの取得を行います。
     * 関連データ取得がONの場合フィールド値の更新時にこの処理が呼ばれます。
     * 各フィールドのgetRelationDataメソッドが呼び出され、その結果を親フォームに設定します。
     */
    async getRelationData() {
        try {
            const m = this.getWebMethod('getRelationData');
            const form = this.getParentForm();
            const param = this.getAjaxParameter();
            const ret = await m.execute(param);
            if (ret.status === JsonResponse.SUCCESS) {
                for (const k in ret.result) {
                    if (Array.isArray(ret.result[k])) {
                        const t = form.getComponent(k);
                        if (t != null && typeof t.setTableData === 'function') {
                            t.setTableData(ret.result[k]);
                        }
                    }
                    else {
                        form.setFieldValue(k, ret.result[k]);
                    }
                }
                this.onUpdateRelationField(ret.result);
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * INPUTまたはSELECTタグへ値を設定します。
     * @param comp 値を設定するコンポーネント。
     * @param value 値.
     */
    setInputValue(comp, value) {
        if (value === null || value === undefined) {
            // undefined をそのまま渡すと getter になってしまうのを防ぐため空文字にする
            comp.val("");
            return;
        }
        if (typeof value === "string" || typeof value === "number") {
            // string と number なら as any なしで安全に渡せる！
            comp.val(value);
        }
        else {
            // 数値、文字列以外はそれぞれの型のフィールでで対応。
            comp.val("");
        }
    }
    /**
     * SPAN等の表示用タグへ値を設定します。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setTextValue(comp, value) {
        if (value == null) {
            comp.text('');
        }
        else {
            comp.text(String(value));
        }
    }
    /**
     * 値を設定します。
     * @param value 設定値。
     */
    setValue(value) {
        const comp = this.get();
        if (comp != null) {
            const tag = comp.prop('tagName');
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
                this.setInputValue(comp, value);
            }
            else {
                this.setTextValue(comp, value);
            }
        }
    }
    /**
     * 値を取得します。
     * @return 値。
     */
    getValue() {
        const comp = this.get();
        if (comp != null) {
            const tag = comp.prop('tagName');
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
                return comp.val();
            }
            else {
                return comp.text();
            }
        }
        else {
            return null;
        }
    }
    /**
     * フィールドの検証を行ないます。
     * 各フィールドのバリデータを呼び出します。
     * 追加のチェックが必要な場合、このメソッドをオーバーライドします。
     * @returns 検証結果。問題が発生しなければnullを返します。
     */
    validate() {
        const val = this.get().val();
        this.value = val;
        if (this.validators != null) {
            for (let i = 0; i < this.validators.length; i++) {
                const v = this.validators[i];
                if (v.validate(val) === false) {
                    const msg = v.getMessage(this.label);
                    return new ValidationError(this.id, msg);
                }
            }
        }
        return null;
    }
    /**
     * データ確認用のspanタグを作成します。
     * checkbox,raido,select等のフィールドをロックした場合、元々のコントロールを隠し
     * &lt;span&gt;タグで値を表示します。
     * @param comp 対応するコンポーネント。
     * @returns 作成したspan要素。
     */
    addSpan(comp) {
        const spanid = this.id + '_span';
        let span = this.parent.get(spanid);
        if (span.length === 0) {
            comp.after("<span data-id='" + spanid + "' id='" + this.realId + "_span' class='selectSpan'></span>");
            span = this.parent.get(spanid);
        }
        return span;
    }
    /**
     * テキストボックスをロックします。
     * @param lk ロックする場合true。
     */
    lockTextbox(lk) {
        const comp = this.get();
        if (comp != null) {
            if (lk) {
                comp.prop('readonly', true);
                comp.css('border-style', 'none');
                comp.css('outline', 'none');
                comp.addClass('lockedTextbox');
            }
            else {
                comp.prop('readonly', comp.prop('readonly-bak'));
                comp.css('border-style', '');
                comp.css('outline', '');
                comp.removeClass('lockedTextbox');
            }
        }
    }
    /**
     * ラジオボタンをロックします。
     * @param lk ロックする場合true。
     */
    lockRadio(lk) {
        const comp = this.get();
        if (comp != null) {
            const block = comp.parent('span');
            let v = '';
            comp.each((_, el) => {
                if ($(el).prop('checked')) {
                    v = $(el).val();
                }
            });
            const span = this.addSpan(block);
            if (lk) {
                block.hide();
                span.show();
                this.setTextValue(span, v);
            }
            else {
                block.show();
                span.hide();
            }
        }
    }
    /**
     * チェックボックスをロックします。
     * @param lk ロックする場合true。
     */
    lockCheckbox(lk) {
        const comp = this.get();
        if (comp != null) {
            const block = comp.parent('span');
            const v = [];
            comp.each((_, el) => {
                if ($(el).prop('checked')) {
                    v.push($(el).val());
                }
            });
            const span = this.addSpan(block);
            if (lk) {
                block.hide();
                span.show();
                this.setTextValue(span, v);
            }
            else {
                block.show();
                span.hide();
            }
        }
    }
    /**
     * ファイルフィールドをロックします。
     * @param lk ロックする場合true。
     */
    lockFile(lk) {
        const comp = this.get();
        if (comp != null) {
            const selbtn = this.parent.get(this.id + '_sel');
            const delbtn = this.parent.get(this.id + '_del');
            const fnlink = this.parent.get(this.id + '_link');
            if (lk) {
                selbtn.hide();
                delbtn.hide();
                if (String(comp.val()).length > 0) {
                    comp.next('a:first').hide();
                }
            }
            else {
                selbtn.show();
                const v = fnlink.attr('href');
                if (v != null && v.length > 0) {
                    delbtn.show();
                }
                else {
                    delbtn.hide();
                }
                comp.next('a:first').show();
            }
        }
    }
    /**
     * SELECTをロックします。
     * @param lk ロックする場合true。
     */
    lockSelect(lk) {
        const comp = this.get();
        if (comp != null) {
            if (lk) {
                comp.css('border-style', 'none');
                comp.css('outline', 'none');
                comp.css('pointer-events', 'none');
                comp.css('appearance', 'none');
                comp.on('keydown keypress keyup', (event) => {
                    event.preventDefault();
                    return false;
                });
            }
            else {
                comp.css('border-style', '');
                comp.css('outline', '');
                comp.css('pointer-events', 'auto');
                comp.css('appearance', 'auto');
                comp.off('keydown keypress keyup');
            }
        }
    }
    /**
     * フィールドのロック/ロック解除を行ないます。
     * @param lk ロックする場合true。
     */
    lock(lk) {
        if (lk === false && this.readonly === true) {
            return;
        }
        const comp = this.get();
        if (comp != null) {
            const tag = String(comp.prop('tagName'));
            const type = String(comp.prop('type') ?? '').toLowerCase();
            if ((tag === 'INPUT' && (type === 'text' ||
                type === 'password' ||
                type === 'email' ||
                type === 'url' ||
                type === 'tel' ||
                type === 'number')) || tag === 'TEXTAREA') {
                this.lockTextbox(lk);
            }
            else if (tag === 'INPUT' && type === 'radio') {
                this.lockRadio(lk);
            }
            else if (tag === 'INPUT' && type === 'checkbox') {
                this.lockCheckbox(lk);
            }
            else if (tag === 'INPUT' && type === 'file') {
                this.lockFile(lk);
            }
            else if (tag === 'SELECT') {
                this.lockSelect(lk);
            }
        }
    }
    /**
     * 必須入力フィールドがどうかを判定します。
     * 指定されたフィールドがテキスト入力フィールとまたはSELECTでかつ
     * 必須バリデータが設定されている場合trueを返します。
     * @param [el] フィールドに対応するjQueryオブジェクト。HTMLテーブル中のフィールドの場合指定します。
     */
    isRequired(el) {
        if (el == null) {
            el = this.get();
        }
        if (el != null) {
            const tag = el.prop('tagName');
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
                for (let i = 0; i < this.validatorList.length; i++) {
                    const v = this.newInstance(this.validatorList[i]);
                    if (v.constructor.name === 'RequiredValidator'
                        || v.constructor.name === 'DisplayedRequiredValidator') {
                        return true;
                    }
                }
            }
        }
        return false;
    }
    /**
     * 必須設定を切り替えます。
     * @param required 必須フラグ。
     */
    setRequired(required) {
        if (!required) {
            const vlist = [];
            for (let i = 0; i < this.validators.length; i++) {
                if (!(this.validators[i] instanceof RequiredValidator)) {
                    vlist.push(this.validators[i]);
                }
            }
            this.validators = vlist;
        }
        else {
            let req = false;
            for (let i = 0; i < this.validators.length; i++) {
                if (this.validators[i] instanceof RequiredValidator) {
                    req = true;
                }
            }
            if (!req) {
                const v = new RequiredValidator();
                this.validators.push(v);
            }
        }
        if (required) {
            const e = this.getLabelElement();
            e?.addClass('requiredFieldLabel');
        }
        else {
            const e = this.getLabelElement();
            e?.removeClass('requiredFieldLabel');
        }
    }
    /**
     * 入力補完データを取得します。
     * 対応するフィールドのgetAutocompleteSourceを呼び出し、入力候補を取得します。
     * @param リスト設定メソッド.
     */
    async getSource(res) {
        // IME入力中の場合はリストを表示しない
        if (this.#isComposing) {
            return;
        }
        try {
            const method = this.getWebMethod('getAutocompleteSource');
            const param = this.getAjaxParameter();
            const ret = await method.execute(param);
            if (ret.status === JsonResponse.SUCCESS) {
                const list = [];
                for (let i = 0; i < ret.result.length; i++) {
                    const m = ret.result[i];
                    for (const key in m) {
                        const v = m[key];
                        if (typeof v === 'string') {
                            // サニタイズをエスケープする。
                            m[key] = this.safeUnescape(v);
                        }
                    }
                    list.push(m);
                }
                res(list);
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * autocompleteの選択時の処理を記述します。
     */
    onAutocompleteSelected() {
        if (!this.relationDataAcquisition) {
            this.onUpdateRelationField();
        }
    }
    /**
     * Autocompleteの設定を行います。
     */
    setAutocomplete() {
        const fld = this.get();
        if (fld != null) {
            fld.autocomplete({
                search: (ev) => {
                    this.adjustIdIndex($(ev.currentTarget));
                },
                source: (_, res) => {
                    void this.getSource(res);
                },
                select: (ev, ui) => {
                    for (const k in ui.item) {
                        if (k === 'label') {
                        }
                        else if (k === 'value') {
                        }
                        else {
                            if (this.parent instanceof Form) {
                                this.parent.setFieldValue(k, ui.item[k]);
                            }
                            else if (this.parent instanceof HtmlTable) {
                                if (this.parent.parent != null) {
                                    const frm = this.parent.parent;
                                    frm.setFieldValue(k, ui.item[k]);
                                }
                            }
                        }
                    }
                    if (this.calcEventField) {
                        logger.log('thisField.calcEventField=' + this.calcEventField);
                        const form = this.getParentForm();
                        form.onCalc($(ev.currentTarget));
                    }
                    this.onAutocompleteSelected();
                }
            });
        }
    }
    /**
     * フィールドのIDが変更された場合呼び出されます。
     * EditableHtmlTableの場合、行追加/削除やソートによって、各フィールドのIDが変化します。
     * DateField等はIDが変わると、datepickerの動作がおかしくなるため、このメソッドで、
     * datepickerを再作成を行います。
     */
    onIdChange() {
    }
    /**
     * フィールドが削除された場合呼び出されます。
     * HtmlTableのデータ更新時やEdiatableHtmlTableの行削除時等フィールドが、削除されるタイミングで
     * 呼び出されます。通常イベントハンドラ等の削除を行います。
     */
    onDestroy() {
        this.get().unbind();
    }
    /**
     * マップ中の対応フィールドを比較します。
     * @param a 比較対象のマップ1。
     * @param b 比較対象のマップ2。
     * @returns 比較結果。
     */
    comp(a, b) {
        let ret = 0;
        if (a[this.id].toString() < b[this.id].toString()) {
            ret = -1;
        }
        else if (a[this.id].toString() > b[this.id].toString()) {
            ret = 1;
        }
        return ret;
    }
    /**
     * 同一フォーム内の別フィールドまたは同一テーブルの同一行内のフィールドを取得します。
     * @param id 取得するフィールドID。
     * @returns フィールド。
     */
    getNearField(id) {
        const tableId = this.getHtmlTableId(this.id);
        if (tableId != null) {
            return this.parent.getSameRowField(this, id);
        }
        else {
            return this.parent.getComponent(id);
        }
    }
    /**
     * 安全なunescape処理。
     * @param 入力文字列。
     * @return unescape結果。
     *
     */
    safeUnescape(escapedValue) {
        if (!escapedValue)
            return '';
        // 文字列を「text/html」としてブラウザのメモリ上で安全にパース
        const parser = new DOMParser();
        const doc = parser.parseFromString(escapedValue, 'text/html');
        // パースされたドキュメントのbodyからテキストのみを抽出して返す
        return doc.body.textContent || '';
    }
}
