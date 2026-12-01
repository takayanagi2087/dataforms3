/**
 * @fileOverview {@link CheckListBoxField}クラスを記述したファイルです。
 */
import { MultiSelectField } from './MultiSelectField.js';
/**
 * @class CheckListBoxField
 * 複数選択リストフィールドクラス。
 * <pre>
 * </pre>
 * @extends MultiSelectField
 */
export class CheckListBoxField extends MultiSelectField {
    /**
     * スクロールリスト用のDIV設定済フラグ。
     */
    #noListDiv = true;
    /**
     * 各項目の間に改行を追加します。
     */
    addBr() {
        const f = this.getParentForm();
        let first = true;
        f.find("[name='" + this.id + "']").each((_, el) => {
            if (first) {
                first = false;
            }
            else {
                $(el).before('<br>');
            }
        });
    }
    /**
     * オプションを設定します。
     * @param opt オプション情報。
     */
    setOptionList(opt) {
        if (opt != null) {
            this.optionList = opt;
        }
        let hide = false;
        if (this.optionList == null || this.optionList.length === 0) {
            this.optionList = [];
            this.optionList.push({ value: '', name: '' });
            hide = true;
        }
        const f = this.getParentForm();
        if (this.#noListDiv) {
            const span = f.find('#' + this.selectorEscape(this.id + '[0]')).parents('span:first');
            const div = span.parents(':first');
            span.wrap("<div class='checkboxList' style='height: " + (div.innerHeight() - 5) + "px !important;'></div>");
            this.#noListDiv = false;
        }
        this.setCheckboxOptionList();
        if (hide) {
            f.find("[name='" + this.id + "']").hide();
        }
        else {
            this.addBr();
        }
    }
}
