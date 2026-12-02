/**
 * @fileOverview {@link EnumQueryForm}クラスを記述したファイルです。
 */
import { QueryForm } from '../../../controller/QueryForm.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
/**
 * @class EnumQueryForm
 *
 * @extends QueryForm
 */
export class EnumQueryForm extends QueryForm {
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
        if (currentPage.userInfo.userLevel == 'developer') {
            this.get('exportInitDataButton').on("click", () => {
                void this.exportInitData();
            });
            this.get('importDataButton').on("click", () => {
                void this.importInitData();
            });
        }
        else {
            this.get('exportInitDataButton').remove();
            this.get('importDataButton').remove();
        }
    }
    /**
     * データのエクスポートを行います。
     */
    async exportInitData() {
        try {
            const ret = await currentPage.confirm(null, MessagesUtil.getMessage('message.exportAsInitialDataConfirm'));
            if (ret) {
                const data = await this.submit('export');
                if (data != null) {
                    await currentPage.alert(null, data.result);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * データのインポートを行います。
     */
    async importInitData() {
        try {
            const ret = await currentPage.confirm(null, MessagesUtil.getMessage('message.importInitialDataConfirm'));
            if (ret) {
                const data = await this.submit('importData');
                if (data != null) {
                    await currentPage.alert(null, data.result);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
