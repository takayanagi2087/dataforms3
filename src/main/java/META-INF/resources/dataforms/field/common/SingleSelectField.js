/**
 * @fileOverview {@link SingleSelectField}クラスを記述したファイルです。
 */
import { SelectField } from './SelectField.js';
/**
 * @class SingleSelectField
 * 単一選択リストクラス。
 * <pre>
 * </pre>
 * @extends SelectField
 */
export class SingleSelectField extends SelectField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * INPUTまたはSELECTタグへ値を設定します。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setInputValue(comp, value) {
        const tag = comp.prop('tagName');
        const type = comp.prop('type');
        if ('INPUT' === tag && 'radio' === String(type)) {
            comp.each((_, el) => {
                if ($(el).val() == value) {
                    $(el).prop('checked', true);
                }
            });
        }
        else {
            comp.val(value);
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
            const type = comp.prop('type');
            let ret = undefined;
            if ('INPUT' === tag && 'radio' === String(type)) {
                comp.each((_, el) => {
                    if ($(el).prop('checked')) {
                        ret = $(el).val();
                    }
                });
            }
            else {
                ret = comp.val();
            }
            if (typeof ret === "string" || typeof ret === "number") {
                // 単一選択なので文字列または数値のみを返す。
                return ret;
            }
            else {
                return null;
            }
        }
        else {
            return null;
        }
    }
}
