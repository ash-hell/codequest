import type { Practice } from './index';

// Unit 1 follows learncpp.com; unit 2 follows Epic's Unreal Engine C++ documentation.
// Unreal's headers cannot be compiled outside the engine: unit 2's exercises rebuild each idea in standard C++.
const LEARN = 'https://www.learncpp.com/cpp-tutorial/';
const EPIC = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/';
const NOTE = `

The code is compiled on godbolt.org (needs a connection). The standard library is already included, and the tests bring their own \`main\`.`;
const UE_NOTE = `${NOTE} Unreal's own headers only build inside the engine, so this exercise rebuilds the idea in standard C++.`;

export default {
  'cpp-1-1': {
    source: { title: 'learncpp – Fundamental data types', url: LEARN + 'introduction-to-fundamental-data-types/' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `Write \`float Damage(float Base, float Multiplier)\` that returns \`Base × Multiplier\`, and \`int ClampHealth(int Health)\` that keeps a value between \`0\` and \`100\`.${NOTE}`,
        starter: `float Damage(float Base, float Multiplier) {
    return 0.0f;
}

int ClampHealth(int Health) {
    return Health;
}
`,
        tests: `int main() {
    check(Damage(10.f, 1.5f) == 15.f, "Damage(10, 1.5) == 15");
    check(ClampHealth(-20) == 0, "ClampHealth(-20) == 0");
    check(ClampHealth(150) == 100, "ClampHealth(150) == 100");
    check(ClampHealth(42) == 42, "ClampHealth(42) == 42");
}`,
        concept: { title: 'Functions and if', text: 'A function gives its return type first, then its parameters with their types. `if (x < 0) return 0;` leaves the function early. Unreal has `FMath::Clamp(Value, Min, Max)`; the standard library has `std::clamp`.', code: 'int Abs(int x) {\n    if (x < 0) return -x;\n    return x;\n}' },
        hint: 'if (Health < 0) return 0; if (Health > 100) return 100; return Health; — or std::clamp(Health, 0, 100).',
        solution: `float Damage(float Base, float Multiplier) {
    return Base * Multiplier;
}

int ClampHealth(int Health) {
    return std::clamp(Health, 0, 100);
}`,
        explanation: 'Clamping health is everywhere in games. In Unreal you would write FMath::Clamp(Health, 0, MaxHealth).',
      },
    ],
  },
  'cpp-1-2': {
    source: { title: 'learncpp – Introduction to pointers', url: LEARN + 'introduction-to-pointers/' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `\`Heal\` should add \`Amount\` to the caller's variable, but it changes a copy. Fix its parameter. Then write \`int SafeHealth(const int* Health)\` that returns the value pointed to, or \`0\` when the pointer is \`nullptr\`.${NOTE}`,
        starter: `void Heal(int Health, int Amount) {
    Health += Amount;
}

int SafeHealth(const int* Health) {
    return *Health;
}
`,
        tests: `int main() {
    int hp = 50;
    Heal(hp, 25);
    check(hp == 75, "Heal changes the caller's variable (50 + 25 = 75)");
    check(SafeHealth(&hp) == 75, "SafeHealth reads through the pointer");
    check(SafeHealth(nullptr) == 0, "SafeHealth(nullptr) == 0 instead of crashing");
}`,
        concept: { title: 'References and null checks', text: 'Add `&` to a parameter type (`int& x`) to work on the caller’s variable instead of a copy. Before reading `*p`, check `p != nullptr`: reading through a null pointer crashes the program (in Unreal, the whole editor).', code: 'void Reset(int& n) { n = 0; }\nint Read(const int* p) { return p ? *p : -1; }' },
        hint: 'void Heal(int& Health, int Amount) — and return Health ? *Health : 0;',
        solution: `void Heal(int& Health, int Amount) {
    Health += Amount;
}

int SafeHealth(const int* Health) {
    return Health != nullptr ? *Health : 0;
}`,
        explanation: 'The starter version of SafeHealth would crash on nullptr (the run stops with a segmentation fault): always check pointers you did not create.',
      },
    ],
  },
  'cpp-1-3': {
    source: { title: 'learncpp – Introduction to classes', url: LEARN + 'introduction-to-classes/' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `Complete the class \`Weapon\`: its constructor stores \`Damage\` and \`Ammo\`; \`Fire()\` uses one ammo and returns \`true\`, or returns \`false\` when the weapon is empty; \`GetAmmo()\` is a const getter.${NOTE}`,
        starter: `class Weapon {
public:
    Weapon(int InDamage, int InAmmo) {}
    bool Fire() { return true; }
    int GetAmmo() const { return 0; }
    int GetDamage() const { return Damage; }
private:
    int Damage = 0;
    int Ammo = 0;
};
`,
        tests: `int main() {
    Weapon Pistol(10, 2);
    check(Pistol.GetDamage() == 10 && Pistol.GetAmmo() == 2, "the constructor stores damage and ammo");
    check(Pistol.Fire() && Pistol.GetAmmo() == 1, "Fire() uses one ammo");
    Pistol.Fire();
    check(!Pistol.Fire(), "Fire() returns false when empty");
    check(Pistol.GetAmmo() == 0, "ammo never goes below 0");
}`,
        concept: { title: 'Constructor initializer list', text: 'After the constructor’s parameters, `: Member(value), Other(value)` sets members before the body runs. Unreal names constructor parameters with an **In** prefix (`InDamage`) to tell them apart from members.', code: 'Door(bool InOpen) : bIsOpen(InOpen) {}' },
        hint: 'Weapon(int InDamage, int InAmmo) : Damage(InDamage), Ammo(InAmmo) {} — in Fire: if (Ammo == 0) return false; --Ammo; return true;',
        solution: `class Weapon {
public:
    Weapon(int InDamage, int InAmmo) : Damage(InDamage), Ammo(InAmmo) {}
    bool Fire() {
        if (Ammo <= 0) return false;
        --Ammo;
        return true;
    }
    int GetAmmo() const { return Ammo; }
    int GetDamage() const { return Damage; }
private:
    int Damage = 0;
    int Ammo = 0;
};`,
        explanation: 'Ammo is private: the only way to change it is Fire(), which keeps the rule “never below 0” in one place.',
      },
    ],
  },
  'cpp-1-4': {
    source: { title: 'learncpp – Virtual functions', url: LEARN + 'virtual-functions/' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `\`Enemy::Speed()\` returns \`300\`. Make it overridable, then write \`class Runner : public Enemy\` whose \`Speed()\` is **twice** the base speed (call the base version, like \`Super::\` in Unreal).${NOTE}`,
        starter: `class Enemy {
public:
    virtual ~Enemy() = default;
    int Speed() const { return 300; }
};

class Runner : public Enemy {
};
`,
        tests: `int main() {
    Runner R;
    const Enemy& AsEnemy = R;
    check(R.Speed() == 600, "Runner::Speed() == 600");
    check(AsEnemy.Speed() == 600, "called through an Enemy reference, the Runner version still runs");
}`,
        concept: { title: 'virtual and override', text: 'Without `virtual`, a call through a base-class reference always runs the base version. Mark the base function `virtual`, redefine it in the derived class with `override`, and call the parent with `Base::Function()`.', code: 'class Base { public: virtual int Size() const { return 1; } };\nclass Big : public Base {\npublic:\n    int Size() const override { return Base::Size() * 10; }\n};' },
        hint: 'virtual int Speed() const … and in Runner: public: int Speed() const override { return Enemy::Speed() * 2; }',
        solution: `class Enemy {
public:
    virtual ~Enemy() = default;
    virtual int Speed() const { return 300; }
};

class Runner : public Enemy {
public:
    int Speed() const override { return Enemy::Speed() * 2; }
};`,
        explanation: 'Unreal works the same way: BeginPlay and Tick are virtual in AActor, and your override calls Super::BeginPlay().',
      },
    ],
  },
  'cpp-1-5': {
    source: { title: 'learncpp – Smart pointers and move semantics', url: LEARN + 'introduction-to-smart-pointers-move-semantics/' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `Write \`std::unique_ptr<SaveGame> MakeSave(int Level)\` that creates a save with that level, and \`void Store(Slot& S, std::unique_ptr<SaveGame> Save)\` that gives the save to the slot.${NOTE}`,
        starter: `struct SaveGame { int Level = 0; };
struct Slot { std::unique_ptr<SaveGame> Data; };

std::unique_ptr<SaveGame> MakeSave(int Level) {
    return nullptr;
}

void Store(Slot& S, std::unique_ptr<SaveGame> Save) {
}
`,
        tests: `int main() {
    auto Save = MakeSave(7);
    check(Save != nullptr && Save->Level == 7, "MakeSave(7) creates a save at level 7");
    Slot S;
    Store(S, std::move(Save));
    check(S.Data != nullptr && S.Data->Level == 7, "the slot owns the save");
    check(Save == nullptr, "the moved-from pointer is empty");
}`,
        concept: { title: 'make_unique and std::move', text: '`std::make_unique<T>()` creates an object owned by a `unique_ptr`. There is only ever one owner, so you cannot copy it: hand it over with `std::move(ptr)`, which leaves `ptr` empty. Unreal has the same pair: `MakeUnique` and `MoveTemp`.', code: 'auto P = std::make_unique<Item>();\nP->Count = 3;\nOwner.Item = std::move(P);   // P is now nullptr' },
        hint: 'auto Save = std::make_unique<SaveGame>(); Save->Level = Level; return Save; — and S.Data = std::move(Save);',
        solution: `struct SaveGame { int Level = 0; };
struct Slot { std::unique_ptr<SaveGame> Data; };

std::unique_ptr<SaveGame> MakeSave(int Level) {
    auto Save = std::make_unique<SaveGame>();
    Save->Level = Level;
    return Save;
}

void Store(Slot& S, std::unique_ptr<SaveGame> Save) {
    S.Data = std::move(Save);
}`,
        explanation: 'No delete anywhere: the save is freed when the slot is destroyed. Remember that UObjects are freed by the garbage collector instead.',
      },
    ],
  },
  'cpp-1-6': {
    source: { title: 'learncpp – Introduction to lambdas', url: LEARN + 'introduction-to-lambdas-anonymous-functions/' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `Write \`int CountAbove(const std::vector<int>& Scores, int Limit)\` (how many scores are greater than \`Limit\`, with \`std::count_if\` and a lambda), and \`void SortDescending(std::vector<int>& Scores)\` (highest first, with \`std::sort\` and a lambda).${NOTE}`,
        starter: `int CountAbove(const std::vector<int>& Scores, int Limit) {
    return 0;
}

void SortDescending(std::vector<int>& Scores) {
}
`,
        tests: `int main() {
    std::vector<int> S = {10, 40, 25, 5};
    check(CountAbove(S, 20) == 2, "CountAbove({10, 40, 25, 5}, 20) == 2");
    SortDescending(S);
    check((S == std::vector<int>{40, 25, 10, 5}), "SortDescending gives {40, 25, 10, 5}");
}`,
        concept: { title: 'Algorithms with lambdas', text: '`std::count_if(begin, end, predicate)` counts the elements for which the lambda returns true. `std::sort(begin, end, compare)` uses a lambda `(a, b)` that returns true when `a` must come before `b`. Capture outside variables in `[ ]`.', code: 'std::sort(v.begin(), v.end(), [](int a, int b) { return a < b; });' },
        hint: 'return std::count_if(Scores.begin(), Scores.end(), [Limit](int s) { return s > Limit; }); — and compare with a > b.',
        solution: `int CountAbove(const std::vector<int>& Scores, int Limit) {
    return std::count_if(Scores.begin(), Scores.end(), [Limit](int s) { return s > Limit; });
}

void SortDescending(std::vector<int>& Scores) {
    std::sort(Scores.begin(), Scores.end(), [](int a, int b) { return a > b; });
}`,
        explanation: 'In Unreal: Scores.Sort([](int32 A, int32 B) { return A > B; }); and Algo::CountIf — the same lambdas.',
      },
    ],
  },
  'cpp-2-1': {
    source: { title: 'Epic – C++ coding standard', url: EPIC + 'epic-cplusplus-coding-standard-for-unreal-engine' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `Following Unreal's naming rules, declare a struct for player stats with an \`int32\` named \`Level\` (start at 1) and a boolean that says whether the player is alive (start at true). The tests expect the exact Unreal-style names: the struct is a plain struct (prefix **F**) called \`…PlayerStats\`, and the boolean is \`…IsAlive\` with the boolean prefix.${UE_NOTE}`,
        starter: `using int32 = std::int32_t; // Unreal's fixed-size integer

struct PlayerStats {
    int32 Level = 1;
    bool IsAlive = true;
};
`,
        tests: `int main() {
    FPlayerStats S;
    check(S.Level == 1, "FPlayerStats::Level starts at 1");
    check(S.bIsAlive, "FPlayerStats::bIsAlive starts at true");
}`,
        concept: { title: 'Prefixes', text: 'Plain structs start with **F** (`FVector`), booleans with **b** (`bIsAlive`), Actors with **A**, other UObjects with **U**, enums with **E**, templates with **T**.', code: 'struct FWeaponData {\n    float Damage = 10.f;\n    bool bIsAutomatic = false;\n};' },
        hint: 'Rename the struct FPlayerStats and the member bIsAlive.',
        solution: `using int32 = std::int32_t; // Unreal's fixed-size integer

struct FPlayerStats {
    int32 Level = 1;
    bool bIsAlive = true;
};`,
        explanation: 'In the engine you would also add USTRUCT(BlueprintType) and GENERATED_BODY() so Blueprints can use it.',
      },
    ],
  },
  'cpp-2-3': {
    source: { title: 'Epic – Components', url: EPIC + 'components-in-unreal-engine' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `A mini version of Unreal's actor and components. \`Actor::Tick\` must tick **every** component it owns. Then write \`MoverComponent\`: each tick it moves its owner's \`X\` by \`Speed × DeltaTime\`.${UE_NOTE}`,
        starter: `struct Actor;

struct ActorComponent {
    Actor* Owner = nullptr;
    virtual ~ActorComponent() = default;
    virtual void TickComponent(float DeltaTime) {}
};

struct Actor {
    float X = 0.f;
    std::vector<std::unique_ptr<ActorComponent>> Components;

    template <typename T>
    T* CreateDefaultSubobject() {
        auto C = std::make_unique<T>();
        C->Owner = this;
        T* Raw = C.get();
        Components.push_back(std::move(C));
        return Raw;
    }

    void Tick(float DeltaTime) {
    }
};

struct MoverComponent : ActorComponent {
    float Speed = 100.f;
};
`,
        tests: `int main() {
    Actor A;
    MoverComponent* M = A.CreateDefaultSubobject<MoverComponent>();
    M->Speed = 200.f;
    A.Tick(0.5f);
    check(A.X == 100.f, "after one tick of 0.5 s at 200 units/s, X == 100");
    A.Tick(0.25f);
    check(A.X == 150.f, "frame-rate independent: another 0.25 s adds 50");
}`,
        concept: { title: 'Composition', text: 'The actor owns its components and calls each one every frame. A component reaches its actor through its **Owner** pointer (`GetOwner()` in Unreal). Loop over the owned pointers with `for (auto& C : Components)`.', code: 'for (auto& C : Components) {\n    C->TickComponent(DeltaTime);\n}' },
        hint: 'In Actor::Tick, loop and call C->TickComponent(DeltaTime). In MoverComponent: void TickComponent(float DeltaTime) override { Owner->X += Speed * DeltaTime; }',
        solution: `struct Actor;

struct ActorComponent {
    Actor* Owner = nullptr;
    virtual ~ActorComponent() = default;
    virtual void TickComponent(float DeltaTime) {}
};

struct Actor {
    float X = 0.f;
    std::vector<std::unique_ptr<ActorComponent>> Components;

    template <typename T>
    T* CreateDefaultSubobject() {
        auto C = std::make_unique<T>();
        C->Owner = this;
        T* Raw = C.get();
        Components.push_back(std::move(C));
        return Raw;
    }

    void Tick(float DeltaTime) {
        for (auto& C : Components) C->TickComponent(DeltaTime);
    }
};

struct MoverComponent : ActorComponent {
    float Speed = 100.f;
    void TickComponent(float DeltaTime) override { Owner->X += Speed * DeltaTime; }
};`,
        explanation: 'This is how UActorComponent::TickComponent and GetOwner() work. The mover can now go on any actor.',
      },
    ],
  },
  'cpp-2-4': {
    source: { title: 'Epic – Array containers (TArray)', url: EPIC + 'array-containers-in-unreal-engine' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `Write \`int* Find(std::unordered_map<std::string, int>& Ammo, const std::string& Key)\`, which works like \`TMap::Find\`: a pointer to the value, or \`nullptr\` when the key is missing. Then \`bool UseAmmo(...)\` removes one round if there is any left.${UE_NOTE}`,
        starter: `using AmmoMap = std::unordered_map<std::string, int>;

int* Find(AmmoMap& Ammo, const std::string& Key) {
    return &Ammo[Key];
}

bool UseAmmo(AmmoMap& Ammo, const std::string& Key) {
    return false;
}
`,
        tests: `int main() {
    AmmoMap Ammo = {{"Pistol", 1}};
    check(Find(Ammo, "Rifle") == nullptr, "Find returns nullptr for a missing key");
    check(Ammo.size() == 1, "Find does not add missing keys");
    check(Find(Ammo, "Pistol") && *Find(Ammo, "Pistol") == 1, "Find points to the value");
    check(UseAmmo(Ammo, "Pistol") && Ammo["Pistol"] == 0, "UseAmmo removes one round");
    check(!UseAmmo(Ammo, "Pistol"), "UseAmmo fails when empty");
    check(!UseAmmo(Ammo, "Rocket"), "UseAmmo fails for an unknown weapon");
}`,
        concept: { title: 'find instead of [ ]', text: '`Map[Key]` **adds** the key when it is missing. To look without changing the map, use `Map.find(Key)`: it returns `Map.end()` when the key is absent, otherwise an iterator whose `->second` is the value.', code: 'auto It = Map.find(Key);\nif (It != Map.end()) { int& Value = It->second; }' },
        hint: 'auto It = Ammo.find(Key); return It == Ammo.end() ? nullptr : &It->second; — UseAmmo: int* N = Find(Ammo, Key); if (!N || *N <= 0) return false; --*N; return true;',
        solution: `using AmmoMap = std::unordered_map<std::string, int>;

int* Find(AmmoMap& Ammo, const std::string& Key) {
    auto It = Ammo.find(Key);
    return It == Ammo.end() ? nullptr : &It->second;
}

bool UseAmmo(AmmoMap& Ammo, const std::string& Key) {
    int* Count = Find(Ammo, Key);
    if (Count == nullptr || *Count <= 0) return false;
    --*Count;
    return true;
}`,
        explanation: 'TMap::Find returns exactly this kind of pointer: if (int32* Count = Ammo.Find(Name)) { … }.',
      },
    ],
  },
  'cpp-2-5': {
    source: { title: 'Epic – Unreal object handling', url: EPIC + 'unreal-object-handling-in-unreal-engine' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `Unreal's \`Cast<AEnemy>(Actor)\` returns \`nullptr\` when the actor is not an enemy. Write \`int TotalBounty(const std::vector<Actor*>& Actors)\`: the sum of \`Bounty\` of the actors that are \`Enemy\` objects. Skip null pointers and non-enemies.${UE_NOTE}`,
        starter: `struct Actor { virtual ~Actor() = default; };
struct Enemy : Actor { int Bounty = 0; };
struct Crate : Actor {};

int TotalBounty(const std::vector<Actor*>& Actors) {
    int Total = 0;
    for (Actor* A : Actors) {
        Total += static_cast<Enemy*>(A)->Bounty;
    }
    return Total;
}
`,
        tests: `int main() {
    Enemy Orc; Orc.Bounty = 50;
    Enemy Bat; Bat.Bounty = 5;
    Crate Box;
    std::vector<Actor*> Level = {&Orc, &Box, nullptr, &Bat};
    check(TotalBounty(Level) == 55, "only enemies count: 50 + 5 == 55");
    check(TotalBounty({}) == 0, "an empty level gives 0");
}`,
        concept: { title: 'A checked cast', text: '`dynamic_cast<Enemy*>(A)` checks the real type of the object at run time and returns `nullptr` if it is not an Enemy (or if A is null). `static_cast` does **no** check. Unreal’s `Cast<T>` is the checked kind.', code: 'if (Enemy* E = dynamic_cast<Enemy*>(A)) {\n    // E is a real Enemy here\n}' },
        hint: 'Inside the loop: if (Enemy* E = dynamic_cast<Enemy*>(A)) Total += E->Bounty;',
        solution: `struct Actor { virtual ~Actor() = default; };
struct Enemy : Actor { int Bounty = 0; };
struct Crate : Actor {};

int TotalBounty(const std::vector<Actor*>& Actors) {
    int Total = 0;
    for (Actor* A : Actors) {
        if (Enemy* E = dynamic_cast<Enemy*>(A)) Total += E->Bounty;
    }
    return Total;
}`,
        explanation: 'The starter treats the crate (and the null pointer) as an enemy: garbage values or a crash. In Unreal: if (AEnemy* E = Cast<AEnemy>(Actor)).',
      },
    ],
  },
  'cpp-2-6': {
    source: { title: 'Epic – Delegates and lambda functions', url: EPIC + 'delegates-and-lambda-functions-in-unreal-engine' },
    practice: [
      {
        type: 'code', lang: 'cpp',
        prompt: `Build a tiny multicast delegate like Unreal's: \`Add\` stores a listener, \`Broadcast(Damage)\` calls **every** listener with the damage. Then make \`HealthComponent::TakeDamage\` broadcast \`OnDamaged\`.${UE_NOTE}`,
        starter: `struct FOnDamaged {
    std::vector<std::function<void(int)>> Listeners;
    void Add(std::function<void(int)> F) {}
    void Broadcast(int Damage) {}
};

struct HealthComponent {
    int Health = 100;
    FOnDamaged OnDamaged;
    void TakeDamage(int Damage) {
        Health -= Damage;
    }
};
`,
        tests: `int main() {
    HealthComponent H;
    int Shown = 0, Shakes = 0;
    H.OnDamaged.Add([&Shown](int D) { Shown += D; });
    H.OnDamaged.Add([&Shakes](int) { ++Shakes; });
    H.TakeDamage(30);
    check(H.Health == 70, "TakeDamage removes health");
    check(Shown == 30, "the first listener got the damage");
    check(Shakes == 1, "the second listener was called too");
}`,
        concept: { title: 'std::function', text: '`std::function<void(int)>` stores anything callable with an int: a function or a lambda. Keep them in a vector, then call each one: `for (auto& F : Listeners) F(Damage);`. Unreal’s `AddDynamic` + `Broadcast` work the same way.', code: 'std::function<void(int)> Log = [](int x) { std::cout << x; };\nLog(3);' },
        hint: 'Add: Listeners.push_back(F); Broadcast: for (auto& F : Listeners) F(Damage); TakeDamage: OnDamaged.Broadcast(Damage);',
        solution: `struct FOnDamaged {
    std::vector<std::function<void(int)>> Listeners;
    void Add(std::function<void(int)> F) { Listeners.push_back(std::move(F)); }
    void Broadcast(int Damage) { for (auto& F : Listeners) F(Damage); }
};

struct HealthComponent {
    int Health = 100;
    FOnDamaged OnDamaged;
    void TakeDamage(int Damage) {
        Health -= Damage;
        OnDamaged.Broadcast(Damage);
    }
};`,
        explanation: 'The component does not know the HUD or the camera shake: they subscribed themselves. That is the point of delegates.',
      },
    ],
  },
  'cpp-2-2': { source: { title: 'Epic – UPROPERTY specifiers', url: EPIC + 'unreal-engine-uproperties' } },
} satisfies Practice;
