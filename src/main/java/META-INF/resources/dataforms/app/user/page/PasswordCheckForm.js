/**
 * @fileOverview PasswordCheckFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
import { JsonResponse } from '../../../response/JsonResponse.js';
/**
 * @class PasswordCheckForm
 *
 * @extends Form
 */
export class PasswordCheckForm extends Form {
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
        this.get('checkPasswordButton').on("click", () => {
            void this.checkPassword();
            return false;
        });
    }
    /**
     * パスワードの確認。
     */
    async checkPassword() {
        try {
            if (this.validate()) {
                const r = await this.submit('checkPassword');
                const dataforms = this.parent;
                dataforms.resetErrorStatus();
                logger.log('r=', r);
                if (r.status == JsonResponse.SUCCESS) {
                    eval(this.onOkScript);
                }
                else {
                    dataforms.setErrorInfo(this.getValidationResult(r), this);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
