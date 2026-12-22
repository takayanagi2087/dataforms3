package jp.dataforms.fw.util;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * スクリプトエクスポートユーティリティ。
 */
public class TypeScriptExportUtil {
	
	/**
	 * Logger。
	 */
	private static Logger logger = LogManager.getLogger(TypeScriptExportUtil.class);
	
	/**
	 * コンストラクタ。
	 */
	private TypeScriptExportUtil() {
		
	}

	/**
	 * TypeScriptソースリストを取得します。
	 * @return TypeScriptソースリスト。
	 * @throws Exception 例外。
	 */
	public static List<String> getScriptList() throws Exception {
		var ret = new ArrayList<String>();
		ClassFinder cf = new ClassFinder();
		List<String> flist = cf.findResource("/META-INF/resources");
		for (String f: flist) {
			String respath = f.replaceAll("/META-INF/resources", "");
			if (respath.indexOf("/doc/") == 0) {
				continue;
			}
			if (respath.indexOf("dataforms/") >= 0) {
				if (respath.matches("(.+\\.ts$)|(.+\\.d\\.ts\\.map$)|(.+\\.js$)")) {
					ret.add(respath);
				}
			}
		}
		return ret;
	}
	
	/**
	 * リソースファイルのエクスポート。
	 * @param tslib TypeScriptライブラリのパス。。
	 * @param path リソースファイルのパス。
	 * @throws Exception 例外。
	 */
	private static void exportResourceFile(final String tslib, final String path) throws Exception {
		String text = WebResourceUtil.getWebResource(path);
		File file = new File(tslib + path);
		logger.debug("outpath=" + file.getAbsolutePath());
		if (!file.getParentFile().exists()) {
			file.getParentFile().mkdirs();
		}
//		FileUtil.backup(webResourcePath + "/" + path);
		FileUtil.writeTextFile(file.getAbsolutePath(), text, "utf-8");
	}

	
	/**
	 * タイプスクリプトライブラリをプロジェクトに出力します。
	 * @param tslib 出力先パス。
	 * @throws Exception 例外。
	 */
	public static void exportTypeScriptSrc(final String tslib) throws Exception {
		var list = TypeScriptExportUtil.getScriptList();
		for (String file: list) {
			logger.debug("file = " + file);
			TypeScriptExportUtil.exportResourceFile(tslib, file);
//			String text = WebResourceUtil.getWebResource(file);
//			FileUtil.writeTextFile(tslib + file, text, "utf-8");
		}
	}
}
