#include <iostream>
using namespace std;

int stack[5];
int top = -1;

int main(){
	
	top++;
	stack[top] = 5;
	
	top++;
	stack[top] = 10;
	
	cout << "isi stack setelah push : " <<endl;
	for(int i = top; i >= 0; i--) {
		cout << stack [i] <<endl;
		
	}
	 // POP
	 cout << "\nData yang Keluar : " <<stack[top] << endl;
top--;

cout << "\nIsi stack stelah pop" << endl;
for (int i = top ;i >= 0 ; i--) {
cout << stack[i] << endl;
}
cin.get();
}	