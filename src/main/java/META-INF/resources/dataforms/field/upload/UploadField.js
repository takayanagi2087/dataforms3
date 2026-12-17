/**
 * @fileOverview {@link UploadField}クラスを記述したファイルです。
 */
import { MessagesUtil } from '../../util/MessagesUtil.js';
import { ValidationError } from '../../validator/ValidationError.js';
import { Field } from '../base/Field.js';
/**
 * @class FileReceiver
 * ファイルDrag&Drop受付領域。
 * @extends Field
 */
class UploadReceiver {
    /**
     * UploadField.
     */
    #uploadField = null;
    /**
     * コンストラクタ。
     * @param uploadField ファイルフィールド。
     */
    constructor(uploadField) {
        this.#uploadField = uploadField;
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * ファイルのドロップイベントの設定を行います。
     * </pre>
     */
    attach() {
        const msg = MessagesUtil.getMessage('message.uploadreceiver');
        logger.log('realId=' + this.#uploadField.realId);
        const rdiv = this.#uploadField.parent.find("[data-id='" + this.#uploadField.id + "_rcv']");
        rdiv.text(msg);
        rdiv.show();
        rdiv.on('dragenter', (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            $(ev.target).addClass('uploadReceiverActive');
        });
        rdiv.on('dragover', (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
        });
        rdiv.on('drop', (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            $(ev.target).removeClass('uploadReceiverActive');
            const event = ev.originalEvent;
            if (event.dataTransfer != null) {
                this.setFile(event.dataTransfer.files);
            }
        });
        rdiv.on('dragleave', (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            $(ev.target).removeClass('uploadReceiverActive');
        });
    }
    /**
     * ファイルを設定します。
     * @param files ファイルリスト。
     */
    setFile(files) {
        if (this.#uploadField != null) {
            const el = this.#uploadField.get().get()[0];
            el.files = files;
            let fld = this.#uploadField.get();
            if (fld != null) {
                this.#uploadField.selectFile(fld);
            }
        }
    }
}
/**
 * @class UploadField
 * ファイルフィールドクラス。
 * <pre>
 * 各種ファイルフィールドの基底クラスです。
 * </pre>
 * @extends Field
 */
export class UploadField extends Field {
    downloadUrl = null;
    downloadParameter = null;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.downloadUrl = null;
        this.downloadParameter = null;
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 削除チェックボックス、ダウンロードリンクなどの設定を行います。
     * </pre>
     */
    attach() {
        const comp = this.get();
        if (comp != null) {
            this.addElements(comp);
            super.attach();
            const selid = this.id + '_sel'; // 選択ボタンID.
            const delid = this.id + '_del'; // ファイル削除のチェックボックス.
            this.parent.get(selid).on("click", (ev) => {
                const inpid = String($(ev.currentTarget).attr(this.getIdAttribute())).replace('_sel', '');
                this.id = inpid;
                this.parent.get(inpid).click();
            });
            this.parent.get(delid).on("click", (ev) => {
                this.id = String($(ev.currentTarget).attr(this.getIdAttribute())).replace('_del', '');
                $(ev.currentTarget).hide();
                this.delFile();
            });
            comp.on("change", (ev) => {
                this.adjustIdIndex($(ev.currentTarget));
                this.selectFile($(ev.currentTarget));
            });
            if (this.readonly) {
                this.lock(true);
            }
            else {
                this.lock(false);
            }
            const tag = comp.prop('tagName');
            const type = comp.prop('type');
            if (tag == 'INPUT' && String(type).toLowerCase() == 'file') {
                comp.hide();
            }
            else {
                this.parent.get(selid).hide();
            }
            if (this.enableReceiver) {
                if (this.get().prop('tagName') == 'INPUT') {
                    const r = new UploadReceiver(this);
                    r.attach();
                }
            }
            logger.log('contentTypeList=', this.contentTypeList);
            // preview領域の設定。
            {
                const pvid = this.id + '_pv'; // preview領域.
                const pvdiv = this.parent.get(pvid);
                if (this.preview) {
                    pvdiv.show();
                }
                else {
                    pvdiv.hide();
                }
                logger.log('UploadField:', this);
                this.setupThumbnail();
                this.setupVideoPlayer();
                this.setupAudioPlayer();
            }
        }
    }
    /**
     * サムネイルのイベントを設定します。
     */
    setupThumbnailEvent() {
        const linkid = this.id + '_link';
        const link = this.parent.get(linkid);
        const thumbid = this.id + '_thm'; // サムネイルID.
        const thumb = this.parent.get(thumbid);
        thumb.click(() => {
            const fval = String(this.get().val() ?? '');
            const val = {
                fileName: '',
                size: '',
                downloadParameter: null
            };
            if (fval.length == 0) {
                val.fileName = String(link.attr('data-value') ?? '');
                val.size = String(link.attr('data-size') ?? '');
                val.downloadParameter = link.attr('data-dlparam') ?? null;
            }
            else {
                const fl = this.get().get()[0].files?.[0];
                if (fl == null) {
                    return;
                }
                const url = URL.createObjectURL(fl);
                val.fileName = fl.name;
                val.size = fl.size;
                val.url = url;
                logger.log('url=' + url);
            }
            if (val.fileName.length > 0) {
                this.showImage(val);
            }
        });
    }
    /**
     * サムネイルの設定を行います。
     */
    setupThumbnail() {
        const thmid = this.id + '_thm';
        const thmdiv = this.parent.get(thmid);
        thmdiv.width(this.thumbnailWidth);
        if (this.thumbnailHeight != null) {
            thmdiv.height(this.thumbnailHeight);
            thmdiv.css('line-height', this.thumbnailHeight + 'px');
        }
        else {
            // サムネイルの高さがnullの場合自動調整。
            thmdiv.css('height', 'auto');
        }
        this.setupThumbnailEvent();
    }
    /**
     * ビデオプレーヤーの設定を行います。
     */
    setupVideoPlayer() {
        const vpid = this.id + '_vp';
        const vpdiv = this.parent.get(vpid);
        vpdiv.width(this.videoPlayerWidth);
        vpdiv.find('video').width(this.videoPlayerWidth);
        if (this.videoPlayerHeight != null) {
            vpdiv.height(this.videoPlayerHeight);
            vpdiv.find('video').css('height', 'auto');
            vpdiv.css('line-height', this.videoPlayerHeight + 'px');
        }
        else {
            // サムネイルの高さがnullの場合自動調整。
            vpdiv.css('height', 'auto');
        }
        this.setupPlayerEvent(this.getVideoPlayer());
    }
    /**
     * ビデオプレーヤーの設定を行います。
     */
    setupAudioPlayer() {
        const apid = this.id + '_ap';
        const apdiv = this.parent.get(apid);
        apdiv.width(this.audioPlayerWidth);
        apdiv.find('audio').width(this.audioPlayerWidth);
        if (this.audioPlayerHeight != null) {
            apdiv.height(this.audioPlayerHeight);
            apdiv.find('audio').css('height', 'auto');
            apdiv.css('line-height', this.audioPlayerHeight + 'px');
        }
        else {
            // サムネイルの高さがnullの場合自動調整。
            apdiv.css('height', 'auto');
        }
        this.setupPlayerEvent(this.getAudioPlayer());
    }
    /**
     * プレーヤーのイベントを設定します。
     * @param player プレーヤー。
     */
    setupPlayerEvent(player) {
        player.on('abort', (ev) => {
            logger.log('abort');
            setTimeout(() => {
                this.deleteDownloadingFile($(ev.currentTarget));
            }, 3000);
        });
        player.on('ended', (ev) => {
            logger.log('ended');
            setTimeout(() => {
                this.deleteDownloadingFile($(ev.currentTarget));
            }, 3000);
        });
    }
    /**
     * ダウンロード中のファイルを削除します。
     * @param player プレーヤー。
     */
    async deleteDownloadingFile(player) {
        try {
            const key = player.attr('data-key');
            logger.log('key=' + key);
            const m = this.getWebMethod('deleteDownloadingFile');
            await m.execute(key);
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * 指定されたURLの画像を表示します。
     * @param img イメージ。
     */
    showImage(img) {
        logger.log('img=' + JSON.stringify(img));
        if (this.parent.id == 'imageForm') {
            return;
        }
        //		let dlg = currentPage.getComponent("imageDialog");
        //		if (dlg == null) {
        if (img != null) {
            if (img.url != null) {
                window.open(img.url, '_image');
            }
            else {
                let url = location.pathname + '?dfMethod=' + encodeURIComponent(this.getUniqId()) + '.download' + '&' + img.downloadParameter + '&mode=inline';
                if (currentPage.csrfToken != null) {
                    url += '&csrfToken=' + currentPage.csrfToken;
                }
                window.open(url, '_image');
            }
        }
        //		} else {
        //			let imgfrm = dlg.getComponent("imageForm");
        //			let imgfld = imgfrm.getComponent("image");
        //			logger.dir(imgfld);
        //			imgfld.setValue(img);
        //			dlg.showModal();
        //		}
    }
    /**
     * ファイルフィールドに付随する各種コンポーネントを配置します。
     * @param comp ファイルフィールド。
     */
    addElements(comp) {
        const htmlstr = this.additionalHtmlText;
        const html = htmlstr.replace(/\$\{fieldId\}/g, this.id);
        const tag = comp.prop('tagName');
        const type = comp.prop('type');
        if ('INPUT' == tag && type == 'file') {
            comp.after(html);
        }
        else if (tag == 'DIV' || tag == 'SPAN') {
            comp.html(html);
        }
    }
    /**
     * 画像ファイル指定時のprevie表示。
     * @param inputFile ファイルフィールド。
     * @param thumb サムネイル。
     */
    async previewImage(inputFile, thumb) {
        const fileList = inputFile.get()[0].files;
        if (fileList != null && fileList.length > 0) {
            const dataUri = await new Promise((resolve, reject) => {
                const fileReader = new FileReader();
                fileReader.onload = () => {
                    if (fileReader.result != null) {
                        resolve(fileReader.result);
                    }
                    else {
                        reject(new Error('Failed to read file.'));
                    }
                };
                fileReader.onerror = () => {
                    reject(fileReader.error);
                };
                const file = fileList[0];
                if (file !== undefined) {
                    fileReader.readAsDataURL(file);
                }
            });
            thumb.attr('src', dataUri);
        }
    }
    /**
     * プレビューを非表示にします。
     */
    hideAllPreview() {
        this.parent.get(this.id + '_pv').find('div.preview').hide();
    }
    /**
     * ローカルファイルのプレビューを設定します。
     * <pre>
     * 画像ファイルの場合はそのサムネイルを設定。
     * 動画、音声の場合はそのプレーヤーを表示します。
     * </pre>
     * @param fld ファイルフィールド。
     * @param filename ファイル名。
     */
    setLocalFilePreview(fld, filename) {
        this.hideAllPreview();
        const ct = this.getContentType(filename);
        logger.log('contentType=' + ct);
        //
        if (ct?.indexOf('image/') == 0) {
            logger.log('image');
            const thumbid = this.id + '_thm'; // サムネイルID.
            this.parent.get(thumbid).show();
            const thumb = this.parent.find('#' + this.selectorEscape(thumbid) + ' img');
            void this.previewImage(fld, thumb);
        }
        else if (ct?.indexOf('video/') == 0) {
            logger.log('video');
            const vpid = this.id + '_vp'; // サムネイルID.
            this.parent.get(vpid).show();
            const vp = this.parent.find('#' + this.selectorEscape(vpid) + ' video');
            const f = fld.get()[0];
            const file = f.files[0];
            if (file !== undefined) {
                const url = URL.createObjectURL(file);
                logger.log('url=' + url);
                vp.attr('src', url);
            }
        }
        else if (ct?.indexOf('audio/') == 0) {
            logger.log('audio');
            const vpid = this.id + '_ap'; // サムネイルID.
            this.parent.get(vpid).show();
            const vp = this.parent.find('#' + this.selectorEscape(vpid) + ' audio');
            const f = fld.get()[0];
            const file = f.files[0];
            if (file !== undefined) {
                const url = URL.createObjectURL(file);
                logger.log('url=' + url);
                vp.attr('src', url);
            }
        }
    }
    /**
     * サーバー画像のサムネイルを設定します。
     * @param value ファイル情報。
     */
    setServerImageThumbnail(value) {
        const thumbid = this.id + '_thm'; // サムネイルID.
        const thumb = this.parent.get(thumbid);
        this.downloadUrl = null;
        if (value != null) {
            const linkid = this.id + '_link';
            const fnlink = this.parent.get(linkid);
            if (value.url == null) {
                const func = '.downloadThumbnail';
                let url = location.pathname + '?dfMethod=' + encodeURIComponent(this.getUniqId()) + func + '&' + value.downloadParameter;
                if (currentPage.csrfToken != null) {
                    url += '&csrfToken=' + currentPage.csrfToken;
                }
                thumb.find('img').attr('src', url);
                this.downloadUrl = url;
            }
            else {
                thumb.find('img').attr('src', value.url);
                fnlink.attr('href', 'javascript:void(0);');
                this.downloadUrl = value.url;
            }
        }
        else {
            thumb.find('img').removeAttr('src');
            thumb.find('img').attr('alt', '');
            this.downloadUrl = null;
        }
    }
    /**
     * ダウンロードURLを取得します。
     * @param value ファイル情報。
     */
    getDownloadUrl(value) {
        let url = location.pathname + '?dfMethod=' + encodeURIComponent(this.getUniqId()) + '.download' + '&' + value.downloadParameter;
        if (currentPage.csrfToken != null) {
            url += '&csrfToken=' + currentPage.csrfToken;
        }
        return url;
    }
    /**
     * サーバーファイルのプレビューを設定します。
     * @param value ファイル情報。
     */
    setServerFilePreview(value) {
        this.hideAllPreview();
        if (value != null) {
            if (value.downloadParameter != null) {
                logger.log('setServerFilePreview value=', value);
                const ct = this.getContentType(value.fileName);
                logger.log('contentType=' + ct);
                if (ct?.indexOf('image/') == 0) {
                    const thid = this.id + '_thm';
                    this.parent.get(thid).show();
                    this.setServerImageThumbnail(value);
                }
                else if (ct?.indexOf('video/') == 0) {
                    const vpid = this.id + '_vp';
                    this.parent.get(vpid).show();
                    const video = this.parent.get(vpid).find('video');
                    this.downloadParameter = value.downloadParameter;
                    const url = this.getDownloadUrl(value);
                    video.attr('src', url);
                    video.attr('data-key', value.downloadParameter);
                    this.downloadUrl = url;
                }
                else if (ct?.indexOf('audio/') == 0) {
                    const apid = this.id + '_ap';
                    this.parent.get(apid).show();
                    const audio = this.parent.get(apid).find('audio');
                    this.downloadParameter = value.downloadParameter;
                    const url = this.getDownloadUrl(value);
                    audio.attr('src', url);
                    audio.attr('data-key', value.downloadParameter);
                    this.downloadUrl = url;
                }
            }
            else {
                const linkid = this.id + '_link';
                const fnlink = this.parent.get(linkid);
                fnlink.removeAttr('href');
            }
        }
    }
    /**
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld) {
        const selfileid = this.id + '_selfile'; // 選択ボタンID.
        const selfile = this.parent.get(selfileid);
        const comp = this.get();
        if (comp != null) {
            const el = comp.get()[0];
            let filename = '';
            if (el.files != null && el.files.length > 0) {
                filename = el.files[0].name;
            }
            selfile.html(filename);
            const linkid = this.id + '_link'; // ダウンロードリンク.
            const fnlink = this.parent.get(linkid);
            fnlink.attr('data-value', '');
            fnlink.attr('data-size', '');
            fnlink.attr('data-dlparam', '');
            fnlink.html(String(fnlink.attr('data-value') ?? ''));
            const fnid = this.id + '_fn'; // ファイル名のリンク.
            const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
            fnhidden.val(fnlink.attr('data-value'));
            this.id = String(fld.attr(this.getIdAttribute()));
            this.showDelCheckbox();
            this.setLocalFilePreview(fld, filename);
        }
    }
    /**
     * 指定されたファイル名に対応するContent-Typeを取得します。
     * @param fn ファイル名。
     * @returns Content-Type。
     */
    getContentType(fn) {
        let ret = null;
        const contentTypeList = this.contentTypeList;
        if (contentTypeList != null) {
            for (let i = 0; i < contentTypeList.length; i++) {
                const pat = contentTypeList[i].fnPattern.replace('(?i)', ''); // (?i) はjavascriptでエラーする。
                const regexp = new RegExp(pat, 'i');
                if (regexp.test(fn)) {
                    ret = contentTypeList[i].contentType;
                    break;
                }
            }
        }
        return ret;
    }
    /**
     * 削除チェックボックスの処理を行います。
     */
    delFile() {
        const comp = this.parent.get(this.id);
        const linkid = this.id + '_link'; // ダウンロードリンク.
        const selfileid = this.id + '_selfile'; // 選択ボタンID.
        const fnid = this.id + '_fn'; // ファイル名のリンク.
        const selfile = this.parent.get(selfileid);
        const fnlink = this.parent.get(linkid);
        const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
        selfile.html('');
        fnhidden.val('');
        fnlink.html('');
        fnlink.attr('data-value', '');
        fnlink.attr('data-size', '');
        fnlink.attr('data-dlparam', '');
        comp.val('');
        this.hideAllPreview();
    }
    /**
     * 削除チェックボックスを表示します。
     */
    showDelCheckbox() {
        const delid = this.id + '_del';
        this.parent.get(delid).show();
    }
    /**
     * 削除チェックボックスを隠します。
     */
    hideDelCheckbox() {
        const delid = this.id + '_del';
        this.parent.get(delid).hide();
    }
    /**
     * 値を設定します。
     *
     * @param value 値。
     */
    setValue(value) {
        logger.log('UploadField value=', value);
        const comp = this.get();
        if (comp != null) {
            const tag = comp.prop('tagName');
            const linkid = this.id + '_link';
            const selfileid = this.id + '_selfile';
            const fnid = this.id + '_fn';
            // 選択ファイル名をリセット
            const selfile = this.parent.get(selfileid);
            selfile.html('');
            // 削除フラグのリセット
            if (value != null) {
                let url = location.pathname + '?dfMethod=' + encodeURIComponent(this.getUniqId()) + '.download' + '&' + value.downloadParameter;
                if (currentPage.csrfToken != null) {
                    url += '&csrfToken=' + currentPage.csrfToken;
                }
                const fnlink = this.parent.get(linkid);
                fnlink.attr('href', url);
                const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
                fnlink.html(value.fileName);
                fnlink.attr('data-value', value.fileName);
                fnlink.attr('data-size', String(value.size));
                fnlink.attr('data-dlparam', value.downloadParameter ?? '');
                fnhidden.val(value.fileName);
                if (this.readonly) {
                    this.hideDelCheckbox();
                }
                else {
                    const tag = comp.prop('tagName');
                    const type = comp.prop('type');
                    if ('INPUT' == tag && type == 'file') {
                        this.showDelCheckbox();
                    }
                }
                this.hideDelCheckbox();
            }
            else {
                const fnlink = this.parent.get(linkid);
                fnlink.attr('href', '');
                const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
                fnlink.html('');
                fnlink.attr('data-value', '');
                fnlink.attr('data-size', '');
                fnlink.attr('data-dlparam', '');
                fnhidden.val('');
                this.hideDelCheckbox();
            }
            if ('INPUT' == tag) {
                comp.val('');
            }
            this.setServerFilePreview(value);
        }
    }
    /**
     * 選択肢されているファイルサイズを取得します。
     * @return 選択肢されているファイルサイズ。
     */
    getFileSize() {
        let ret = -1;
        const p = this.get();
        if (p != null) {
            const fileInput = p[0];
            if (fileInput != null) {
                if (fileInput.files && fileInput.files.length > 0) {
                    ret = fileInput.files[0].size;
                }
            }
        }
        return ret;
    }
    /**
     * 値を取得します。
     * @return 値。
     *
     * FIXME: 戻り値を UploadFileValue | nullにすべき。
     */
    getValue() {
        let ret = null;
        const filename = String(this.get().val() ?? '');
        if (filename.length > 0) {
            // ファイルが選択された場合。
            ret = {
                fileName: filename,
                size: this.getFileSize(),
                downloadParameter: null
            };
        }
        else {
            // ファイルが選択されていない場合。
            const linkid = this.id + '_link';
            const fnlink = this.parent.get(linkid);
            const filename = fnlink.attr('data-value');
            if (filename != null && filename.length > 0) {
                const size = fnlink.attr('data-size');
                const downloadParameter = fnlink.attr('data-dlparam');
                ret = {
                    fileName: filename,
                    size: size,
                    downloadParameter: downloadParameter
                };
            }
            else {
                ret = null;
            }
        }
        logger.log("ret=", ret);
        return ret;
    }
    /**
     * フィールドの検証を行ないます。
     * <pre>
     * 各フィールドのバリデータを呼び出します。
     * 追加のチェックが必要な場合、このメソッドをオーバーライドします。
     * </pre>
     * @returns 検証結果。問題が発生しなければnullを返します。
     */
    validate() {
        const val = this.getValue();
        this.value = val;
        if (this.validators != null) {
            for (let i = 0; i < this.validators.length; i++) {
                const v = this.validators[i];
                if (v.validate(val) == false) {
                    const msg = v.getMessage(this.label ?? '');
                    return new ValidationError(this.id, msg);
                }
            }
        }
        return null;
    }
    /**
     * ビデオプレーヤーを取得します。
     * @returns ビデオプレーヤー。
     */
    getVideoPlayer() {
        const playerid = this.id + '_vp';
        const player = this.parent.get(playerid).find('video');
        return player;
    }
    /**
     * 音声プレーヤーを取得します。
     * @returns 音声プレーヤー。
     */
    getAudioPlayer() {
        const playerid = this.id + '_ap';
        const player = this.parent.get(playerid).find('audio');
        return player;
    }
}
