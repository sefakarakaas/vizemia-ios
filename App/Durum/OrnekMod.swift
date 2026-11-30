import Foundation

/// Örnek ekip verisi: ağa bağlanmadan, uydurma kayıtlarla ekip ekranları.
/// İki yoldan açılır:
/// - Ekran testleri: uygulama `-ornek-ekip` ile başlatılır (yalnız geliştirme derlemesi).
/// - App Store incelemesi: ekip girişinde inceleme kullanıcı adı ve şifresi.
///   Apple'ın incelemecisi gerçek müşteri verisi görmesin diye gerçek hesap
///   yerine bu verilir; hiçbir şey okunmaz ya da yazılmaz. Bilgiler herkese açık
///   depoda durduğu için gizli değildir: açtığı şey yalnız örnek veridir.
enum OrnekMod {
    nonisolated(unsafe) static var demo = false

    static let incelemeKullanici = "inceleme"
    static let incelemeSifre = "VizeMia-Demo-2026"

    static var ekip: Bool {
        #if DEBUG
        if ProcessInfo.processInfo.arguments.contains("-ornek-ekip") { return true }
        #endif
        return demo
    }

    static func incelemeGirisi(_ kullanici: String, _ sifre: String) -> Bool {
        kullanici.trimmingCharacters(in: .whitespaces).lowercased() == incelemeKullanici && sifre == incelemeSifre
    }
}
