/**
 * @fileOverview {@link UserAttributeTypeField}クラスを記述したファイルです。
 */
import { EnumTypeSingleSelectField } from '../../../field/common/EnumTypeSingleSelectField.js';
/**
 * @class UserAttributeTypeField
 * ユーザ属性フィールドクラス。
 * <pre>
 * </pre>
 * @extends EnumTypeSingleSelectField
 */
export declare class UserAttributeTypeField extends EnumTypeSingleSelectField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * ユーザ属性を変更されたタイミングで、ユーザ属性値の選択肢を変更します。
     * </pre>
     */
    attach(): void;
    /**
     * ユーザ属性値の選択肢を設定します。
     * @param id ユーザ属性のフィールドID。
     * @param type ユーザ属性名称。
     */
    setUserAttributeValueOption(id: string, type: unknown): void;
    /**
     * 値の設定を行ないます。
     * <pre>
     * 同時にユーザ属性値の選択肢も更新します。
     * </pre>
     * @param v 値。
     */
    setValue(v: string | number | null): void;
}
//# sourceMappingURL=UserAttributeTypeField.d.ts.map