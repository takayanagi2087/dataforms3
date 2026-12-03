/**
 * @fileOverview UserAttributeValueFieldクラスを記述したファイルです。
 */
import { EnumOptionSingleSelectField } from '../../../field/common/EnumOptionSingleSelectField.js';
/**
 * @class UserAttributeValueField
 * ユーザ属性値フィールドクラス。
 * <pre>
 * ユーザ属性を指定すると、その選択肢を取得します。
 * </pre>
 * @extends EnumOptionSingleSelectField
 */
export declare class UserAttributeValueField extends EnumOptionSingleSelectField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * 値の設定を行ないます。
     * <pre>
     * 同時にユーザ属性値の選択肢も更新します。
     * </pre>
     * @param v 値。
     */
    setValue(v: string | number | null): void;
    /**
     * ユーザ属性を設定します。
     * <pre>
     * 指定されたユーザ属性に対応した選択肢を取得し設定します。
     * </pre>
     * @param type ユーザ属性。
     * @param v 値。
     */
    setUserAttributeType(type: unknown, v: string | number | null): Promise<void>;
}
//# sourceMappingURL=UserAttributeValueField.d.ts.map