/**
 * @fileOverview {@link StreamingField}クラスを記述したファイルです。
 */
import { FileField } from './FileField.js';
/**
 * @class StreamingField
 * ストリーミングファイルアップロードフィールドクラス。
 * @extends FileField
 * @deprecated UploadFieldに移行してください。
 */
export class StreamingField extends FileField {
    downloadUrl = null;
    downloadParameter = null;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 削除チェックボックス、ダウンロードリンクなどの設定を行います。
     * </pre>
     */
    attach() {
        super.attach();
        const player = this.getPlayer();
        player.on('abort', () => {
            logger.log('abort');
            setTimeout(() => {
                this.deleteTempFile();
            }, 3000);
        });
        player.on('ended', () => {
            logger.log('ended');
            setTimeout(() => {
                this.deleteTempFile();
            }, 3000);
        });
    }
    /**
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld) {
        super.selectFile(fld);
        const player = this.getPlayer();
        const f = fld.get()[0];
        for (let j = 0; j < (f.files?.length ?? 0); j++) {
            const file = f.files[j];
            if (file !== undefined) {
                const url = URL.createObjectURL(file);
                logger.log('url=' + url);
                player.attr('src', url);
            }
        }
    }
    /**
     * 削除チェックボックスの処理を行います。
     */
    delFile() {
        super.delFile();
        const player = this.getPlayer();
        player.attr('src', null);
    }
    /**
     * ファイルフィールドに付随する各種コンポーネントを配置します。
     * @param comp ファイルフィールド。
     */
    addElements(comp) {
        const htmlstr = this.additionalHtmlText;
        const html = htmlstr.replace(/\$\{fieldId\}/g, this.id);
        logger.log('htmlstr=' + html);
        const tag = comp.prop('tagName');
        const type = comp.prop('type');
        if ('INPUT' == tag && type == 'file') {
            comp.after(html);
        }
        else if (tag == 'DIV' || tag == 'SPAN') {
            comp.html(html);
            this.hideDelCheckbox();
            this.find('div').remove();
        }
    }
    /**
     * ストリーミングデータのプレーヤーを取得します。
     * @returns ストリーミングデータのプレーヤー。
     */
    getPlayer() {
        const playerid = this.id + '_player'; // プレーヤー.
        const player = this.parent.get(playerid);
        return player;
    }
    /**
     * サーバ中のストリーミングデータの一時ファイルを削除します。
     */
    async deleteTempFile() {
        try {
            const playerid = this.id + '_player'; // プレーヤーID.
            const player = this.parent.get(playerid);
            const key = player.attr('data-key');
            logger.log('key=' + key);
            const m = this.getWebMethod('deleteTempFile');
            await m.execute(key);
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * 値を設定します。
     *
     * @param value 値。
     */
    setValue(value) {
        super.setValue(value);
        const videoid = this.id + '_player'; // プレーヤーID.
        const video = this.parent.get(videoid);
        this.downloadUrl = null;
        if (value != null) {
            this.downloadParameter = value.downloadParameter;
            let url = location.pathname + '?dfMethod=' + encodeURIComponent(this.getUniqId()) + '.download' + '&' + value.downloadParameter;
            if (currentPage.csrfToken != null) {
                url += '&csrfToken=' + currentPage.csrfToken;
            }
            video.attr('src', url);
            video.attr('data-key', value.downloadParameter);
            this.downloadUrl = url;
        }
        else {
            video.attr('src', '');
            video.removeAttr('data-key');
            this.downloadUrl = null;
        }
    }
}
