#include <iostream>
using namespace std;

//Pendeklarasian tipe data baru class Mahasiswa
class Barang{
	public:
	char kodebarang[9];
	char namabarang[30];
	float harga;
};
int main(){
	//buat variabel mhs bertipe data Mahasiswa
	Barang brng;
	cout << "Nomor Kode Barang      = "; cin >> brng.kodebarang;
	cout << "Nama Barang            = "; cin >>brng.namabarang;
	cout << "Harga                  = "; cin >> brng.harga;
	cout <<endl;
	cout <<"~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"<<endl;
	cout << "                    Data Anda " << endl;
	cout <<"~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"<<endl;
	cout << "Nomor Kode Barang        = " << brng.kodebarang<<endl;
	cout << "Nama barang              = " << brng.namabarang<<endl;
	cout <<"harga                     = " << brng.harga<< endl;
	cin.get();
}