/**
 * @fileOverview {@link SelectField}クラスを記述したファイルです。
 */
import { Field } from '../base/Field.js';
/**
 * @class SelectField
 * 選択肢フィールドクラス。
 * <pre>
 * 各種選択肢フィールドの基底クラスです。
 * </pre>
 * @extends Field
 * @prop optionList 選択肢リスト。
 *
 */
export class SelectField extends Field {
    optionList = null;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLの要素との対応付けを行ないます。
     * <pre>
     * setOptionListを呼び出し、選択肢を設定します。
     * </pre>
     */
    attach() {
        super.attach();
        this.setOptionList();
        if (this.calcEventField) {
            const comp = this.get();
            if (comp != null) {
                const tag = comp.prop('tagName');
                const type = comp.prop('type');
                if ('INPUT' === tag && (String(type).toLowerCase() === 'radio' || String(type).toLowerCase() === 'checkbox')) {
                    comp.on("click", (ev) => {
                        const form = this.getParentForm();
                        form.onCalc($(ev.currentTarget));
                    });
                }
            }
        }
    }
    /**
     * 対応するHTMLの要素を取得する.
     * @returns 対応するHTMLエレメント。
     */
    get(id) {
        let el = super.get();
        if (el != null) {
            if (el.length === 0) {
                el = this.parent.find("[id^='" + this.selectorEscape(this.id + '[') + "']");
            }
            if (el != null) {
                if (el.length === 0) {
                    el = this.parent.find("[name='" + this.selectorEscape(this.id) + "']");
                }
            }
        }
        return el;
    }
    /**
     * 値に対応する選択肢の名称を取得します。
     * @param value 値。
     * @return 名称。
     */
    getOptionName(value) {
        let ret = '';
        if (value != null && this.optionList != null) {
            for (let i = 0; i < this.optionList.length; i++) {
                const opt = this.optionList[i];
                const ov = opt.value == null ? '' : opt.value.toString();
                const v = value.toString();
                if (ov === v) {
                    ret = opt.name;
                    break;
                }
            }
        }
        return ret;
    }
    /**
     * SPAN等の表示用タグへ値を設定します。
     * <pre>
     * 選択肢の場合は値ではなく名称を設定します。
     * </pre>
     * @param comp コンポーネント。
     * @param value 値。
     */
    setTextValue(comp, value) {
        if (this.optionList != null) {
            if (value == null) {
                comp.text('');
                return;
            }
            for (let i = 0; i < this.optionList.length; i++) {
                const opt = this.optionList[i];
                const ov = opt.value == null ? '' : opt.value.toString();
                const v = value.toString();
                if (ov === v) {
                    comp.text(this.safeUnescape(opt.name));
                    break;
                }
            }
        }
        else {
            if (value != null) {
                comp.text(this.safeUnescape(String(value)));
            }
            else {
                comp.text('');
            }
        }
    }
    /**
     * SelectタグのOptionを展開します。
     */
    setSelectOptionList() {
        const el = this.get();
        if (el != null) {
            let opthtml = '';
            if (this.blankOption) {
                opthtml += "<option value=''></option>";
            }
            for (let i = 0; i < (this.optionList?.length ?? 0); i++) {
                const opt = this.optionList[i];
                opthtml += "<option value='" + opt.value + "'>" + opt.name + '</option>';
            }
            el.html(opthtml);
        }
    }
    /**
     * ラジオボタンのリストを展開します。
     */
    setRadioOptionList() {
        const el = this.get();
        if (el != null) {
            const pl = el.parent();
            pl.html('');
            let opthtml = '';
            for (let i = 0; i < (this.optionList?.length ?? 0); i++) {
                const opt = this.optionList[i];
                opthtml +=
                    "<input type='radio' id='" + this.realId + '[' + i + "]' data-id='" + this.id + '[' + i + "]' name='" + this.id + "' value='" + opt.value + "'/>" +
                        "<label for='" + this.realId + '[' + i + "]'>" + opt.name + '&nbsp;</label>';
            }
            pl.html(opthtml);
        }
    }
    /**
     * チェックボックスのリストを展開します。
     */
    setCheckboxOptionList() {
        const el = this.get();
        if (el != null) {
            const pl = el.parent();
            pl.html('');
            let opthtml = '';
            for (let i = 0; i < (this.optionList?.length ?? 0); i++) {
                const opt = this.optionList[i];
                opthtml +=
                    "<input type='checkbox' id='" + this.realId + '[' + i + "]' data-id='" + this.id + '[' + i + "]' name='" + this.id + "' value='" + opt.value + "'/>" +
                        "<label for='" + this.realId + '[' + i + "]'>" + opt.name + '&nbsp;</label>';
            }
            pl.html(opthtml);
        }
    }
    /**
     * 選択肢を対応する要素に設定します。
     * @param optlist 選択肢のリスト。
     */
    setOptionList(optlist) {
        if (optlist != null) {
            this.optionList = optlist;
        }
        if (this.optionList == null) {
            return;
        }
        const el = this.get();
        if (el != null) {
            if (el.length > 0) {
                if (el.prop('tagName') === 'SELECT') {
                    this.setSelectOptionList();
                }
                else if (el.prop('tagName') === 'INPUT') {
                    if (String(el.attr('type')).toLowerCase() === 'radio') {
                        this.setRadioOptionList();
                    }
                    else if (String(el.attr('type')).toLowerCase() === 'checkbox') {
                        this.setCheckboxOptionList();
                    }
                }
            }
        }
    }
}
