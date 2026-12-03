/**
 * @fileOverview UserAttributeValueFieldクラスを記述したファイルです。
 */
import { JsonResponse } from '../../../response/JsonResponse.js';
import { EnumOptionSingleSelectField } from '../../../field/common/EnumOptionSingleSelectField.js';
/**
 * @class UserAttributeValueField
 * ユーザ属性値フィールドクラス。
 * <pre>
 * ユーザ属性を指定すると、その選択肢を取得します。
 * </pre>
 * @extends EnumOptionSingleSelectField
 */
export class UserAttributeValueField extends EnumOptionSingleSelectField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * 値の設定を行ないます。
     * <pre>
     * 同時にユーザ属性値の選択肢も更新します。
     * </pre>
     * @param v 値。
     */
    setValue(v) {
        logger.log('UserAttributeValueField setValue=' + v);
        // この設定処理は選択肢がそろっていないので空振りします。
        super.setValue(v);
        // 一旦値を保持し、選択肢を取得してから設定します。
        const tid = this.id.replace('userAttributeValue', 'userAttributeType');
        const type = this.getParentForm().getFieldValue(tid);
        void this.setUserAttributeType(type, v);
    }
    /**
     * ユーザ属性を設定します。
     * <pre>
     * 指定されたユーザ属性に対応した選択肢を取得し設定します。
     * </pre>
     * @param type ユーザ属性。
     * @param v 値。
     */
    async setUserAttributeType(type, v) {
        try {
            const m = this.getWebMethod('getTypeOption');
            const opt = await m.execute('type=' + type);
            if (opt.status == JsonResponse.SUCCESS) {
                this.setOptionList(opt.result);
                if (v != null) {
                    super.setValue(v);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
