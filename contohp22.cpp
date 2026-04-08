#include <iostream>
using namespace std;

//Pendeklarasian tipe data baru class Mahasiswa
struct Mahasiswa{
	public:
	char NPM[9];
	char nama[30];
	float ipk;
};
int main(){
	//buat variabel mhs bertipe data Mahasiswa
	Mahasiswa mhs;
	cout << "Nomor Pokok Mahasiswa     = "; cin >> mhs.NPM;
	cout << "Nama Mahasiswa            = "; cin >>mhs.nama;
	cout << "Indek Prestasi kalkulatif = "; cin >> mhs.ipk;
	cout <<endl;
	cout <<"~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"<<endl;
	cout << "                    Data Anda " << endl;
	cout <<"~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"<<endl;
	cout << "Nomor Pokok Mahasiswa    = " << mhs.NPM<<endl;
	cout << "Nama Mahasiswa           = " << mhs.nama<<endl;
	cout <<"indek Prestasi Kalkulatif = " << mhs.ipk << endl;
	cin.get();
}