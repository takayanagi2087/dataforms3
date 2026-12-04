/**
 * @fileOverview UserEditFormクラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
/**
 * @class UserEditForm
 *
 * @extends EditForm
 */
export declare class UserEditForm extends EditForm {
    /**
     * パスワードタイプ。
     */
    userPasswordType: string;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    toEditMode(): void;
    /**
     * データの設定。
     * @param data 表示データ。
     */
    setFormData(data: Record<string, unknown>): void;
}
//# sourceMappingURL=UserEditForm.d.ts.map