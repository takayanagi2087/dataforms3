/**
 * @fileOverview {@link DocFramePage}クラスを記述したファイルです。
 */
'use strict';
import { BasePage } from '../../app/base/page/BasePage.js';
/**
 * @class DocFramePage
 *
 * @extends BasePage
 */
export class DocFramePage extends BasePage {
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
        //		let thisPage = this;
        super.attach();
        const qs = this.getQueryString();
        logger.log("doc=" + qs["doc"]);
        if (qs["doc"] != null) {
            const src = "../" + qs["doc"];
            this.get("docFrame").attr("src", src);
        }
        else {
            const path = this.get("introduction").data("path");
            const src = "../" + path;
            logger.log("src=" + src);
            this.get("docFrame").attr("src", src);
        }
        this.find("a").on("click", (ev) => {
            const path = $(ev.currentTarget).data("path");
            const src = "../" + path;
            this.get("docFrame").attr("src", src);
            $("ul.dropdwn_menu").slideUp();
        });
        this.get("docFrame").on("load", (ev) => {
            this.onLoadDocFrame($(ev.currentTarget));
        });
        $(window).on("resize", () => {
            this.onResize();
        });
        $(".sideMenuGroup").on("click", () => {
            setTimeout(() => {
                this.onResize();
            }, 500);
        });
        this.onResize();
        $(".dropdwn li").on("click", (ev) => {
            $(ev.currentTarget).find("ul.dropdwn_menu").toggle();
        });
    }
    /**
     * Windowサイズ変更の際のiframeのサイズを調整します。
     */
    onResize() {
        this.adjustDocFrameHeight();
    }
    /**
     * ドキュメント表示用のiframeの高さを調整します。
     */
    adjustDocFrameHeight() {
        const docFrame = this.get("docFrame");
        const footer = $("div.footerDiv");
        const top = docFrame.position()?.top ?? 0;
        const bodyHeight = $("body").height() ?? 0;
        const clientHeight = $(window).height() ?? 0;
        logger.log("top=" + top + ",bodyHeight=" + bodyHeight + ",clientHeight=" + clientHeight);
        const menuHeight = $("div.menuDiv").height() ?? 0;
        const menuTop = $("div.menuDiv").position()?.top ?? 0;
        const mainHeight = $("div.mainDiv").height() ?? 0;
        logger.log("main, menu, client = " + mainHeight + "," + menuHeight + "," + clientHeight);
        //		if (bodyHeight > clientHeight) {
        if ((menuTop + menuHeight) > clientHeight) {
            const h = bodyHeight - top - 20;
            logger.log("b h=" + h);
            docFrame.height(h);
        }
        else {
            const h = clientHeight - top - (footer.outerHeight() ?? 0) - 20;
            logger.log("a h=" + h);
            docFrame.height(h);
        }
    }
    /**
     * docFrame内に各機ドキュメントが読み込まれた際の処理を行います。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    onLoadDocFrame(docFrame) {
        const src = docFrame.attr("src") ?? "";
        if (src.indexOf("javadoc") < 0 && src.indexOf("jsdoc") < 0) {
            this.setH2No(docFrame);
            this.setH3No(docFrame);
            this.setFigNo(docFrame);
            this.setFigEvent(docFrame);
            this.setTableNo(docFrame);
            this.setFileNo(docFrame);
        }
        this.adjustDocFrameHeight();
    }
    /**
     * 各H2タグに番号を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    setH2No(docFrame) {
        const n = docFrame.contents().find("h1 > span").text();
        let no = 1;
        docFrame.contents().find("h2").each((_, el) => {
            const text = $(el).html();
            const caption = "<span>" + n + (no++) + ".</span>" + text;
            $(el).html(caption);
        });
    }
    /**
     * 各H3タグに番号を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    setH3No(docFrame) {
        let no = 1;
        let baseno = "";
        docFrame.contents().find("h3").each((_, el) => {
            const n = $(el).prevAll("h2:first").find("span").text();
            if (baseno != n) {
                no = 1;
                baseno = n;
            }
            const text = $(el).html();
            const caption = "<span>" + n + (no++) + ".</span>" + text;
            $(el).html(caption);
        });
    }
    /**
     * 図番を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    setFigNo(docFrame) {
        let no = 1;
        docFrame.contents().find("figure > figcaption").each((_, el) => {
            const text = $(el).html();
            const caption = "図 " + (no++) + "." + text;
            $(el).html(caption);
        });
    }
    /**
     * 表番を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    setTableNo(docFrame) {
        let no = 1;
        docFrame.contents().find("table caption").each((_, el) => {
            const text = $(el).html();
            const caption = "表 " + (no++) + "." + text;
            $(el).html(caption);
        });
    }
    /**
     * ファイル番号を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    setFileNo(docFrame) {
        let no = 1;
        docFrame.contents().find("div.filecaption").each((_, el) => {
            const text = $(el).html();
            const caption = "ファイル " + (no++) + "." + text;
            $(el).html(caption);
        });
    }
    /**
     * 図に対するイベント処理を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    setFigEvent(docFrame) {
        docFrame.contents().find("img").on("click", (ev) => {
            let url = docFrame.attr("src") ?? "";
            const idx = url.lastIndexOf("/");
            if (idx > 0) {
                url = url.substring(0, idx);
            }
            const img = $(ev.currentTarget).attr("src") ?? "";
            const title = $(ev.currentTarget).prev("figcaption").text();
            $("[" + this.getIdAttribute() + "='imageViewer']").attr("src", url + "/" + img);
            const image = new Image();
            image.onload = () => {
                $("[" + this.getIdAttribute() + "='imageDialog']").dialog({
                    modal: true,
                    width: image.width + 34,
                    height: image.height + 64,
                    title: title,
                    resizable: true
                });
            };
            image.src = url + "/" + img;
            logger.log("image.src=" + image.src);
        });
    }
}
