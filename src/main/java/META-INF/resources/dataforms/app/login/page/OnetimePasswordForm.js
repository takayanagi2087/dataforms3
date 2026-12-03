/**
 * @fileOverview OnetimePasswordFormクラスを記述したファイルです。
 */
import { JsonResponse } from '../../../response/JsonResponse.js';
import { Form } from '../../../controller/Form.js';
/**
 * @class OnetimePasswordForm
 *
 * @extends Form
 */
export class OnetimePasswordForm extends Form {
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
        this.get('loginButton').on("click", () => {
            void this.login();
            return false;
        });
        this.get('sendButton').on("click", () => {
            void this.send();
            return false;
        });
    }
    /**
     * ログインを行います。
     */
    async login() {
        try {
            if (this.validate()) {
                const r = await this.submit('login') || null;
                if (r != null) {
                    const dataforms = this.parent;
                    dataforms.resetErrorStatus();
                    if (r.status == JsonResponse.SUCCESS) {
                        currentPage.toTopPage();
                    }
                    else {
                        dataforms.setErrorInfo(this.getValidationResult(r), this);
                    }
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * パスワード再送信。
     */
    async send() {
        try {
            const r = await this.submit('sendOnetimePassword');
            if (r != null) {
                if (r.status == JsonResponse.SUCCESS) {
                    currentPage.alert(null, r.result);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
