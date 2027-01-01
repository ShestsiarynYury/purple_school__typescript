interface Data {
    users: User[];
}

interface User {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    age: number;
    gender: Gender;
    email: string;
    phone: string;
    username: string;
    password: string;
    birthDate: Date;
    image: string;
    bloodGroup: string;
    height: number;
    weight: number;
    eyeColor: string;
    hair: Hair;
    ip: string;
    address: Address;
    macAddress: string;
    university: string;
    bank: {
        cardExpire: string;
        cardNumber: string;
        cardType: string;
        currency: string;
        iban: string;
    }
    company: {
        department: string;
        name: string;
        title: string;
        address: Address
    }
    ein: string;
    ssn: string;
    userAgent: string;
    crypto: {
        coin: string;
        wallet: string;
        network: string;
    }
    role: Role;
}

enum Role {
    Admin = 'admin',
    User = 'user',
    Moderator = 'moderator'
}

interface Address {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    coordinates: {
        lat: string;
        lng: string;
    }
    country: string;
}

interface Hair {
    color: string;
    type: string;
}

enum Gender {
    Female = 'female',
    Male = 'male',
}

async function getUsers(): Promise<Data | undefined> {
  try {
    const response = await fetch('https://dummyjson.com/users');
    
    // fetch does not throw on HTTP error statuses (like 404 or 500)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json() as Data;
    console.log(data);
    return data;
  } catch (error: unknown) {
    console.error('Request failed:', error);
  }
}

getUsers().then(data => {
    data?.users.forEach((user) => {
        console.log(user.lastName);
        console.log(user.firstName);
        console.log(user.age);
        console.log(user.gender);
        console.log(user.role);
    });
});
